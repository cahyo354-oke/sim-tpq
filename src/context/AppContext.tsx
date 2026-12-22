import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  Bidang,
  TPQ,
  MasterJenjang,
  MasterMateri,
  Guru,
  Santri,
  NilaiRapor,
  CatatanRapor,
  AppSettings,
} from '../types';
import {
  initialProfiles,
  initialBidang,
  initialTpq,
  initialMasterJenjang,
  initialMasterMateri,
  initialGuru,
  initialSantri,
  initialNilaiRapor,
  initialCatatanRapor,
  initialAppSettings,
} from '../data/mockData';

interface AppContextType {
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  profiles: UserProfile[];
  bidangList: Bidang[];
  tpqList: TPQ[];
  jenjangList: MasterJenjang[];
  materiList: MasterMateri[];
  guruList: Guru[];
  santriList: Santri[];
  nilaiList: NilaiRapor[];
  catatanList: CatatanRapor[];
  settings: AppSettings;
  
  // Actions
  switchRole: (profileId: string) => void;
  addUserProfile: (data: Omit<UserProfile, 'id'>) => void;
  updateUserProfile: (id: string, data: Partial<UserProfile>) => void;
  deleteUserProfile: (id: string) => void;

  addBidang: (data: Omit<Bidang, 'id'>) => Bidang;
  updateBidang: (id: string, data: Partial<Bidang>) => void;
  deleteBidang: (id: string) => void;

  addTpq: (data: Omit<TPQ, 'id'>) => TPQ;
  updateTpq: (id: string, data: Partial<TPQ>) => void;
  deleteTpq: (id: string) => void;

  addGuru: (data: Omit<Guru, 'id'>) => void;
  updateGuru: (id: string, data: Partial<Guru>) => void;
  deleteGuru: (id: string) => void;

  addSantri: (data: Omit<Santri, 'id'>) => void;
  updateSantri: (id: string, data: Partial<Santri>) => void;
  deleteSantri: (id: string) => void;

  saveNilai: (santriId: string, materiId: string, nilai: number) => void;
  saveCatatan: (data: Omit<CatatanRapor, 'id'>) => void;
  
  addMateri: (data: Omit<MasterMateri, 'id'>) => void;
  deleteMateri: (id: string) => void;

  updateSettings: (data: Partial<AppSettings>) => void;
  resetToDefault: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const migrateProfile = (p: any): UserProfile => {
    if (p && typeof p.username === 'string' && p.username.trim().length > 0) {
      return {
        ...p,
        password: p.password || 'password123',
      };
    }
    const matchedInit = initialProfiles.find((ip) => ip.id === p?.id);
    if (matchedInit) {
      return {
        ...p,
        username: matchedInit.username,
        password: p?.password || matchedInit.password || 'password123',
      };
    }
    const derived =
      typeof p?.email === 'string' && p.email.includes('@')
        ? p.email.split('@')[0].replace(/[^a-zA-Z0-9._-]/g, '_')
        : `user_${p?.id || 'akun'}`;
    return {
      ...p,
      username: derived,
      password: p?.password || 'password123',
    };
  };

  const [profiles, setProfiles] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('tpq_profiles');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const migrated = parsed.map(migrateProfile);
          localStorage.setItem('tpq_profiles', JSON.stringify(migrated));
          return migrated;
        }
      } catch { /* fallback */ }
    }
    return initialProfiles;
  });

  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('tpq_current_user');
    if (saved) {
      try {
        const migrated = migrateProfile(JSON.parse(saved));
        localStorage.setItem('tpq_current_user', JSON.stringify(migrated));
        return migrated;
      } catch { /* fallback */ }
    }
    return initialProfiles[0];
  });

  const [bidangList, setBidangList] = useState<Bidang[]>(() => {
    const saved = localStorage.getItem('tpq_bidang');
    return saved ? JSON.parse(saved) : initialBidang;
  });

  const [tpqList, setTpqList] = useState<TPQ[]>(() => {
    const saved = localStorage.getItem('tpq_tpq');
    return saved ? JSON.parse(saved) : initialTpq;
  });

  const [jenjangList] = useState<MasterJenjang[]>(() => {
    const saved = localStorage.getItem('tpq_jenjang');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.some((j: any) => j.namaJenjang === 'Caberawit A' || j.namaJenjang === 'Caberawit B')) {
          localStorage.setItem('tpq_jenjang', JSON.stringify(initialMasterJenjang));
          return initialMasterJenjang;
        }
        return parsed;
      } catch {
        return initialMasterJenjang;
      }
    }
    return initialMasterJenjang;
  });

  const [materiList, setMateriList] = useState<MasterMateri[]>(() => {
    const saved = localStorage.getItem('tpq_materi');
    return saved ? JSON.parse(saved) : initialMasterMateri;
  });

  const [guruList, setGuruList] = useState<Guru[]>(() => {
    const saved = localStorage.getItem('tpq_guru');
    return saved ? JSON.parse(saved) : initialGuru;
  });

  const [santriList, setSantriList] = useState<Santri[]>(() => {
    const saved = localStorage.getItem('tpq_santri');
    return saved ? JSON.parse(saved) : initialSantri;
  });

  const [nilaiList, setNilaiList] = useState<NilaiRapor[]>(() => {
    const saved = localStorage.getItem('tpq_nilai');
    return saved ? JSON.parse(saved) : initialNilaiRapor;
  });

  const [catatanList, setCatatanList] = useState<CatatanRapor[]>(() => {
    const saved = localStorage.getItem('tpq_catatan');
    return saved ? JSON.parse(saved) : initialCatatanRapor;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('tpq_settings');
    return saved ? JSON.parse(saved) : initialAppSettings;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('tpq_profiles', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem('tpq_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('tpq_bidang', JSON.stringify(bidangList));
  }, [bidangList]);

  useEffect(() => {
    localStorage.setItem('tpq_tpq', JSON.stringify(tpqList));
  }, [tpqList]);

  useEffect(() => {
    localStorage.setItem('tpq_materi', JSON.stringify(materiList));
  }, [materiList]);

  useEffect(() => {
    localStorage.setItem('tpq_guru', JSON.stringify(guruList));
  }, [guruList]);

  useEffect(() => {
    localStorage.setItem('tpq_santri', JSON.stringify(santriList));
  }, [santriList]);

  useEffect(() => {
    localStorage.setItem('tpq_nilai', JSON.stringify(nilaiList));
  }, [nilaiList]);

  useEffect(() => {
    localStorage.setItem('tpq_catatan', JSON.stringify(catatanList));
  }, [catatanList]);

  useEffect(() => {
    localStorage.setItem('tpq_settings', JSON.stringify(settings));
  }, [settings]);

  const switchRole = (profileId: string) => {
    const found = profiles.find((p) => p.id === profileId);
    if (found) {
      setCurrentUser(found);
    }
  };

  const addUserProfile = (data: Omit<UserProfile, 'id'>) => {
    const newProf: UserProfile = {
      id: `prof-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...data,
    };
    setProfiles((prev) => [...prev, newProf]);
  };

  const updateUserProfile = (id: string, data: Partial<UserProfile>) => {
    setProfiles((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    setCurrentUser((prev) => (prev.id === id ? { ...prev, ...data } : prev));
  };

  const deleteUserProfile = (id: string) => {
    setProfiles((prev) => prev.filter((p) => p.id !== id));
  };

  const addBidang = (data: Omit<Bidang, 'id'>): Bidang => {
    const newBidang: Bidang = {
      id: `bidang-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...data,
    };
    setBidangList((prev) => [...prev, newBidang]);
    return newBidang;
  };

  const updateBidang = (id: string, data: Partial<Bidang>) => {
    setBidangList((prev) => prev.map((b) => (b.id === id ? { ...b, ...data } : b)));
  };

  const deleteBidang = (id: string) => {
    setBidangList((prev) => prev.filter((b) => b.id !== id));
  };

  const addTpq = (data: Omit<TPQ, 'id'>): TPQ => {
    const newTpq: TPQ = {
      id: `tpq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...data,
    };
    setTpqList((prev) => [...prev, newTpq]);
    return newTpq;
  };

  const updateTpq = (id: string, data: Partial<TPQ>) => {
    setTpqList((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));
  };

  const deleteTpq = (id: string) => {
    setTpqList((prev) => prev.filter((t) => t.id !== id));
  };

  const addGuru = (data: Omit<Guru, 'id'>) => {
    const newGuru: Guru = {
      id: `guru-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...data,
    };
    setGuruList((prev) => [...prev, newGuru]);
  };

  const updateGuru = (id: string, data: Partial<Guru>) => {
    setGuruList((prev) => prev.map((g) => (g.id === id ? { ...g, ...data } : g)));
  };

  const deleteGuru = (id: string) => {
    setGuruList((prev) => prev.filter((g) => g.id !== id));
  };

  const addSantri = (data: Omit<Santri, 'id'>) => {
    const newSantri: Santri = {
      id: `santri-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...data,
    };
    setSantriList((prev) => [...prev, newSantri]);
  };

  const updateSantri = (id: string, data: Partial<Santri>) => {
    setSantriList(santriList.map((s) => (s.id === id ? { ...s, ...data } : s)));
  };

  const deleteSantri = (id: string) => {
    setSantriList(santriList.filter((s) => s.id !== id));
  };

  const saveNilai = (santriId: string, materiId: string, nilai: number) => {
    const { tahunAjaranAktif, semesterAktif } = settings;
    const existingIndex = nilaiList.findIndex(
      (n) =>
        n.santriId === santriId &&
        n.materiId === materiId &&
        n.tahunAjaran === tahunAjaranAktif &&
        n.semester === semesterAktif
    );

    if (existingIndex >= 0) {
      const updated = [...nilaiList];
      updated[existingIndex] = { ...updated[existingIndex], nilai };
      setNilaiList(updated);
    } else {
      const newNilai: NilaiRapor = {
        id: `nil-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        santriId,
        materiId,
        tahunAjaran: tahunAjaranAktif,
        semester: semesterAktif,
        nilai,
      };
      setNilaiList([...nilaiList, newNilai]);
    }
  };

  const saveCatatan = (data: Omit<CatatanRapor, 'id'>) => {
    const existingIndex = catatanList.findIndex(
      (c) =>
        c.santriId === data.santriId &&
        c.tahunAjaran === data.tahunAjaran &&
        c.semester === data.semester
    );

    if (existingIndex >= 0) {
      const updated = [...catatanList];
      updated[existingIndex] = { ...updated[existingIndex], ...data };
      setCatatanList(updated);
    } else {
      const newCatatan: CatatanRapor = {
        id: `cat-${Date.now()}`,
        ...data,
      };
      setCatatanList([...catatanList, newCatatan]);
    }
  };

  const addMateri = (data: Omit<MasterMateri, 'id'>) => {
    const newM: MasterMateri = { id: `mat-${Date.now()}`, ...data };
    setMateriList([...materiList, newM]);
  };

  const deleteMateri = (id: string) => {
    setMateriList(materiList.filter((m) => m.id !== id));
  };

  const updateSettings = (data: Partial<AppSettings>) => {
    setSettings({ ...settings, ...data });
  };

  const resetToDefault = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        profiles,
        bidangList,
        tpqList,
        jenjangList,
        materiList,
        guruList,
        santriList,
        nilaiList,
        catatanList,
        settings,
        switchRole,
        addUserProfile,
        updateUserProfile,
        deleteUserProfile,
        addBidang,
        updateBidang,
        deleteBidang,
        addTpq,
        updateTpq,
        deleteTpq,
        addGuru,
        updateGuru,
        deleteGuru,
        addSantri,
        updateSantri,
        deleteSantri,
        saveNilai,
        saveCatatan,
        addMateri,
        deleteMateri,
        updateSettings,
        resetToDefault,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
