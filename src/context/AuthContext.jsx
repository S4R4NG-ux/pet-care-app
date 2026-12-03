import React, { createContext, useContext, useState, useEffect } from 'react';

export const DEFAULT_USER = {
  id: 'user-neymar-jr',
  name: 'Neymar jr',
  email: 'neymar.jr@pawpal.pet',
  phone: '+1 (555) 382-9104',
  secondaryPhone: '+1 (555) 749-2018',
  address: '742 Evergreen Terrace, Springfield, OR',
  avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkjwrcpzglFhCvzrju4--5TSKdSM8HiOR762pTtolTbw&s=10',
  bio: 'Lifelong animal lover & dedicated pet parent to Milo and Luna. Passionate about natural pet nutrition, agility training, and weekend forest hikes.',
  role: 'Pet Parent & Guardian',
  roleType: 'user',
  isAdmin: false,
  memberSince: 'March 2024',
  emergencyContact: {
    name: 'David Jenkins (Spouse)',
    phone: '+1 (555) 912-4482',
    relation: 'Family',
  },
  vetNetwork: {
    primaryClinic: 'Paws & Whiskers Vet Clinic',
    primaryDoctor: 'Dr. Emily Ross',
    clinicPhone: '+1 (555) 838-2273',
    emergencyHospital: 'Metro 24/7 Animal Emergency Center',
    emergencyPhone: '+1 (555) 999-4357',
    insuranceProvider: 'Healthy Paws Pet Insurance',
    policyNumber: 'HP-904821-B',
  },
  preferences: {
    emailAlerts: true,
    smsAlerts: true,
    weeklyDigest: true,
    medicationReminders: true,
    appointmentReminders: true,
    weightUnit: 'kg',
    tempUnit: 'Celsius',
  }
};

export const DEFAULT_ADMIN = {
  id: 'admin-pep-gardiola',
  name: 'Dr. Pep Gardiola',
  email: 'admin@pawpal.pet',
  phone: '+91 987357250',
  secondaryPhone: '+1 (555) 920-3300',
  address: 'Paw-Nation Central Veterinary HQ, Suite 400',
  avatar: 'https://imgs.search.brave.com/hHcZmyfXUhDApmyto470LlkzPSONgIDRYOwbMNgiYu4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdDUu/ZGVwb3NpdHBob3Rv/cy5jb20vNDM3MDgw/OTIvNzA4NjkvaS80/NTAvZGVwb3NpdHBo/b3Rvc183MDg2OTY2/NjQtc3RvY2stcGhv/dG8tcGVwLWd1YXJk/aW9sYS1tYW5hZ2Vy/LW1hbmNoZXN0ZXIt/Y2l0eS5qcGc',
  bio: 'Chief Veterinary Medical Officer & Platform Super Administrator. Oversees all clinic branches, pet records, and doctor appointments.',
  role: 'Chief Veterinary Admin',
  roleType: 'admin',
  isAdmin: true,
  adminLevel: 'Super Administrator',
  memberSince: 'January 2023',
  emergencyContact: {
    name: 'Hospital Operations Desk',
    phone: '+1 (555) 920-9999',
    relation: 'Clinic Admin',
  },
  vetNetwork: {
    primaryClinic: 'PawPal Main Animal Medical Center',
    primaryDoctor: 'Dr.Sarang Sibu, DVM',
    clinicPhone: '+1 (555) 920-3344',
    emergencyHospital: 'PawPal 24/7 Trauma Center',
    emergencyPhone: '+1 (555) 920-9111',
    insuranceProvider: 'PawPal Health Network Enterprise',
    policyNumber: 'ADM-EXEC-001',
  },
  preferences: {
    emailAlerts: true,
    smsAlerts: true,
    weeklyDigest: true,
    medicationReminders: true,
    appointmentReminders: true,
    weightUnit: 'kg',
    tempUnit: 'Celsius',
  }
};

export const DEMO_USER_ACCOUNTS = [
  {
    name: 'Neymar JR',
    email: 'neymar.jr@pawpal.pet',
    password: 'password123',
    role: 'Pet Parent (Milo & Luna)',
    roleType: 'user',
    isAdmin: false,
    avatar: 'https://imgs.search.brave.com/STSjgFbmrcDPD7kJ1xEYNeAMdpuZgKrhiVT-oni4CPw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjIw/NDIxMzA1MC9waG90/by9zYW8tcGF1bG8t/YnJhemlsLW5leW1h/ci1vZi1zYW50b3Mt/bG9va3Mtb24tcHJp/b3ItdG8tYS1jYW1w/ZW9uYXRvLXBhdWxp/c3RhLXNlbWktZmlu/YWwtbWF0Y2guanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPV9z/NkNjSnBNSlZ5enJh/VEVDanVacHdWMzA0/RGh3TG9xMWFTQWdZ/eXlKN0U9',
    data: DEFAULT_USER
  },
  {
    name: 'Christiano Ronaldo',
    email: 'christi.cr7@pawpal.pet',
    password: 'password123',
    role: 'Exotics & Bird Caretaker',
    roleType: 'user',
    isAdmin: false,
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKhDHTOsCFLRgSlRu-0ZxxLuTXv7jbrpHvkYHMa3LZnQ&s',
    data: {
      ...DEFAULT_USER,
      id: 'user-alex-rivera',
      name: 'Alex Rivera',
      email: 'alex.rivera@pawpal.pet',
      phone: '+1 (555) 441-8920',
      bio: 'Exotic pet specialist, companion to Kiwi the conure and Barnaby the lop bunny.',
      role: 'Exotics Caretaker',
      roleType: 'user',
      isAdmin: false,
      memberSince: 'January 2025'
    }
  },
  {
    name: 'Dr. Marcus Vance',
    email: 'marcus.vance@vetcare.org',
    password: 'password123',
    role: 'Veterinary Professional',
    roleType: 'user',
    isAdmin: false,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    data: {
      ...DEFAULT_USER,
      id: 'user-dr-marcus',
      name: 'Dr. Marcus Vance',
      email: 'marcus.vance@vetcare.org',
      phone: '+1 (555) 670-3341',
      bio: 'Senior Veterinary Surgeon at City Animal Hospital. Champion of preventive companion pet care.',
      role: 'Veterinarian & Guardian',
      roleType: 'user',
      isAdmin: false,
      memberSince: 'November 2023'
    }
  }
];

export const DEMO_ADMIN_ACCOUNTS = [
  {
    name: 'Dr.David Bekham',
    email: 'admin@pawpal.pet',
    password: 'admin123',
    adminKey: 'PAW-ADMIN-99',
    role: 'Chief Veterinary Administrator',
    roleType: 'admin',
    isAdmin: true,
    avatar: 'https://images.unsplash.com/photo-1594824813590-78965a3d0b28?auto=format&fit=crop&w=400&q=80',
    data: DEFAULT_ADMIN
  },
  {
    name: 'Bruno Fernandas (Ops)',
    email: 'ops.admin@pawpal.pet',
    password: 'admin123',
    adminKey: 'PAW-ADMIN-99',
    role: 'Clinic Operations Manager',
    roleType: 'admin',
    isAdmin: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    data: {
      ...DEFAULT_ADMIN,
      id: 'admin-alex-ops',
      name: 'Alex Rivera',
      email: 'ops.admin@pawpal.pet',
      role: 'Clinic Operations Manager',
      roleType: 'admin',
      isAdmin: true,
      adminLevel: 'Staff Administrator',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      bio: 'Manages clinic appointment queues, inventory, and user registrations across PawPal network.',
      memberSince: 'May 2023'
    }
  }
];


export const DEMO_ACCOUNTS = [...DEMO_USER_ACCOUNTS, ...DEMO_ADMIN_ACCOUNTS];

const INITIAL_DIRECTORY_USERS = [
  {
    id: 'user-neymar-jr',
    name: 'Neymar JR',
    email: 'neymar.jr@pawpal.pet',
    phone: '+1 (555) 382-9104',
    role: 'Pet Parent & Guardian',
    roleType: 'user',
    isAdmin: false,
    status: 'Active',
    petCount: 2,
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkjwrcpzglFhCvzrju4--5TSKdSM8HiOR762pTtolTbw&s=10',
    memberSince: 'March 2024'
  },
  {
    id: 'user-alex-rivera',
    name: 'Alex Rivera',
    email: 'alex.rivera@pawpal.pet',
    phone: '+1 (555) 441-8920',
    role: 'Exotics Caretaker',
    roleType: 'user',
    isAdmin: false,
    status: 'Active',
    petCount: 2,
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKhDHTOsCFLRgSlRu-0ZxxLuTXv7jbrpHvkYHMa3LZnQ&s',
    memberSince: 'January 2025'
  },
  {
    id: 'user-dr-marcus',
    name: 'Dr. Marcus Vance',
    email: 'marcus.vance@vetcare.org',
    phone: '+1 (555) 670-3341',
    role: 'Veterinarian & Guardian',
    roleType: 'user',
    isAdmin: false,
    status: 'Active',
    petCount: 1,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    memberSince: 'November 2023'
  },
  {
    id: 'admin-sarah-jenkins',
    name: 'Dr. Sarah Jenkins',
    email: 'admin@pawpal.pet',
    phone: '+1 (555) 920-3344',
    role: 'Chief Veterinary Admin',
    roleType: 'admin',
    isAdmin: true,
    status: 'Active',
    petCount: 0,
    avatar: 'https://images.unsplash.com/photo-1594824813590-78965a3d0b28?auto=format&fit=crop&w=400&q=80',
    memberSince: 'January 2023'
  },
  {
    id: 'admin-alex-ops',
    name: 'Alex Rivera (Ops)',
    email: 'ops.admin@pawpal.pet',
    phone: '+1 (555) 920-3300',
    role: 'Clinic Operations Manager',
    roleType: 'admin',
    isAdmin: true,
    status: 'Active',
    petCount: 0,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    memberSince: 'May 2023'
  }
];

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
 
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('pawpal_current_user');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Could not read user from localStorage:', e);
    }
    return DEFAULT_USER;
  });

  const [allUsers, setAllUsers] = useState(() => {
    try {
      const savedUsers = localStorage.getItem('pawpal_all_users');
      if (savedUsers) {
        return JSON.parse(savedUsers);
      }
    } catch (e) {
      console.warn('Could not read users list from localStorage:', e);
    }
    return INITIAL_DIRECTORY_USERS;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(user));
  const isAdmin = Boolean(user && (user.isAdmin || user.roleType === 'admin'));

  useEffect(() => {
    if (user) {
      localStorage.setItem('pawpal_current_user', JSON.stringify(user));
      setIsAuthenticated(true);
    } else {
      localStorage.removeItem('pawpal_current_user');
      setIsAuthenticated(false);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('pawpal_all_users', JSON.stringify(allUsers));
  }, [allUsers]);

  /**
   * Login user (Standard Pet Parent login)
   */
  const login = async (email, password) => {
    // Check if matching any demo account (user or admin)
    const matchedDemo = DEMO_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === email.toLowerCase()
    );

    if (matchedDemo) {
      setUser(matchedDemo.data);
      return { success: true, user: matchedDemo.data };
    }

    // Default custom login fallback
    const customUser = {
      ...DEFAULT_USER,
      id: `user-${Date.now()}`,
      name: email.split('@')[0].replace('.', ' ').replace(/^./, (str) => str.toUpperCase()),
      email: email,
      role: 'Pet Parent & Guardian',
      roleType: 'user',
      isAdmin: false,
      memberSince: 'Today',
    };

    setUser(customUser);
    
    // Add to allUsers if not already present
    setAllUsers((prev) => {
      if (prev.some((u) => u.email.toLowerCase() === email.toLowerCase())) return prev;
      return [
        ...prev,
        {
          id: customUser.id,
          name: customUser.name,
          email: customUser.email,
          phone: customUser.phone,
          role: customUser.role,
          roleType: 'user',
          isAdmin: false,
          status: 'Active',
          petCount: 0,
          avatar: customUser.avatar,
          memberSince: 'Today'
        }
      ];
    });

    return { success: true, user: customUser };
  };

  /**
   * Dedicated Admin Login
   */
  const loginAdmin = async (email, password, adminKey = '') => {
    // Check admin demo accounts
    const matchedAdmin = DEMO_ADMIN_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === email.toLowerCase()
    );

    if (matchedAdmin) {
      setUser(matchedAdmin.data);
      return { success: true, user: matchedAdmin.data };
    }

    // If an email contains "admin" or user provided admin password
    if (email.toLowerCase().includes('admin') || password === 'admin123' || adminKey === 'PAW-ADMIN-99') {
      const customAdmin = {
        ...DEFAULT_ADMIN,
        id: `admin-${Date.now()}`,
        name: email.split('@')[0].replace('.', ' ').replace(/^./, (str) => str.toUpperCase()) || 'System Administrator',
        email: email,
        role: 'Platform Administrator',
        roleType: 'admin',
        isAdmin: true,
        adminLevel: 'Staff Administrator',
        memberSince: 'Today'
      };

      setUser(customAdmin);
      return { success: true, user: customAdmin };
    }

    throw new Error('Invalid administrator credentials or unauthorized role.');
  };

 
  const register = async (userData) => {
    const newUser = {
      ...DEFAULT_USER,
      id: `user-${Date.now()}`,
      name: userData.name || 'New Pet Parent',
      email: userData.email,
      phone: userData.phone || '+1 (555) 000-0000',
      role: userData.role || 'Pet Parent & Guardian',
      roleType: 'user',
      isAdmin: false,
      bio: userData.bio || `Passionate pet owner dedicated to keeping their pets happy and healthy.`,
      memberSince: 'Just now',
      emergencyContact: {
        name: userData.emergencyName || '',
        phone: userData.emergencyPhone || '',
        relation: 'Contact',
      }
    };

    setUser(newUser);

    setAllUsers((prev) => [
      ...prev,
      {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        roleType: 'user',
        isAdmin: false,
        status: 'Active',
        petCount: 0,
        avatar: newUser.avatar,
        memberSince: 'Just now'
      }
    ]);

    return { success: true, user: newUser };
  };

  
  const switchRole = (roleType) => {
    if (roleType === 'admin') {
      setUser(DEFAULT_ADMIN);
    } else {
      setUser(DEFAULT_USER);
    }
  };

  
  const updateProfile = (updatedFields) => {
    setUser((prev) => {
      const merged = {
        ...prev,
        ...updatedFields,
        emergencyContact: {
          ...prev.emergencyContact,
          ...(updatedFields.emergencyContact || {})
        },
        vetNetwork: {
          ...prev.vetNetwork,
          ...(updatedFields.vetNetwork || {})
        },
        preferences: {
          ...prev.preferences,
          ...(updatedFields.preferences || {})
        }
      };
      localStorage.setItem('pawpal_current_user', JSON.stringify(merged));
      return merged;
    });
  };

  /**
   * Update user role by Admin
   */
  const updateUserRole = (userId, newRole, newRoleType = 'user') => {
    setAllUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? {
              ...u,
              role: newRole,
              roleType: newRoleType,
              isAdmin: newRoleType === 'admin'
            }
          : u
      )
    );
  };

  
  const deleteUser = (userId) => {
    setAllUsers((prev) => prev.filter((u) => u.id !== userId));
  };

  
  const toggleUserStatus = (userId) => {
    setAllUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' }
          : u
      )
    );
  };

  /**
   * Add new user by Admin
   */
  const addNewUser = (newUserData) => {
    const created = {
      id: `user-${Date.now()}`,
      name: newUserData.name,
      email: newUserData.email,
      phone: newUserData.phone || '+1 (555) 000-0000',
      role: newUserData.role || 'Pet Parent & Guardian',
      roleType: newUserData.roleType || 'user',
      isAdmin: newUserData.roleType === 'admin',
      status: 'Active',
      petCount: newUserData.petCount || 0,
      avatar: newUserData.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
      memberSince: 'Today'
    };
    setAllUsers((prev) => [created, ...prev]);
    return created;
  };

  /**
   * Toggle a preference boolean or value
   */
  const updatePreference = (key, value) => {
    setUser((prev) => {
      const updated = {
        ...prev,
        preferences: {
          ...prev.preferences,
          [key]: value
        }
      };
      localStorage.setItem('pawpal_current_user', JSON.stringify(updated));
      return updated;
    });
  };

  /**
   * Logout user
   */
  const logout = () => {
    setUser(null);
    localStorage.removeItem('pawpal_current_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        isAuthenticated,
        allUsers,
        login,
        loginAdmin,
        register,
        switchRole,
        logout,
        updateProfile,
        updatePreference,
        updateUserRole,
        deleteUser,
        toggleUserStatus,
        addNewUser,
        demoAccounts: DEMO_USER_ACCOUNTS,
        demoUserAccounts: DEMO_USER_ACCOUNTS,
        demoAdminAccounts: DEMO_ADMIN_ACCOUNTS,
        defaultAdmin: DEFAULT_ADMIN,
        defaultUser: DEFAULT_USER
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
