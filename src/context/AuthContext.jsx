import React, { createContext, useContext, useEffect, useState } from 'react';
import { isFirebaseEnabled, auth } from '../firebase/config';
import { 
  signInWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  sendPasswordResetEmail, 
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize and listen to Auth state changes
  useEffect(() => {
    if (isFirebaseEnabled) {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        if (user) {
          // Wrap Firebase auth user with additional admin info
          setCurrentUser({
            uid: user.uid,
            email: user.email,
            name: user.displayName || 'Gym Administrator',
            gymName: localStorage.getItem('gym_name') || 'FitFlow Premium Gym',
            avatar: user.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'
          });
        } else {
          setCurrentUser(null);
        }
        setLoading(false);
      });
      return unsubscribe;
    } else {
      // Local Storage auth session persistence
      const savedUser = localStorage.getItem('gym_auth_user');
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
      setLoading(false);
    }
  }, []);

  // --- Login Action ---
  const login = async (email, password) => {
    setLoading(true);
    try {
      if (isFirebaseEnabled) {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
      } else {
        // Simulated Authentication
        if (email.toLowerCase() === 'admin@fitflow.com' && password === 'password123') {
          const mockUser = {
            uid: 'admin_1',
            email: 'admin@fitflow.com',
            name: localStorage.getItem('gym_admin_name') || 'FitFlow Manager',
            gymName: localStorage.getItem('gym_name') || 'FitFlow Premium Gym',
            avatar: localStorage.getItem('gym_admin_avatar') || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
            role: 'owner'
          };
          localStorage.setItem('gym_auth_user', JSON.stringify(mockUser));
          setCurrentUser(mockUser);
          setLoading(false);
          return mockUser;
        } else {
          throw new Error('Invalid credentials. (Hint: use admin@fitflow.com / password123)');
        }
      }
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  // --- Logout Action ---
  const logout = async () => {
    setLoading(true);
    try {
      if (isFirebaseEnabled) {
        await firebaseSignOut(auth);
      } else {
        localStorage.removeItem('gym_auth_user');
        setCurrentUser(null);
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoading(false);
    }
  };

  // --- Password Recovery Trigger ---
  const resetPassword = async (email) => {
    if (isFirebaseEnabled) {
      await sendPasswordResetEmail(auth, email);
    } else {
      // Simulate API send delay
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (email.toLowerCase() === 'admin@fitflow.com') {
            resolve();
          } else {
            reject(new Error('Admin email not found in records.'));
          }
        }, 1000);
      });
    }
  };

  // --- Update Admin Profile Details ---
  const updateAdminProfile = async (details) => {
    // details: { name, gymName, avatar }
    if (isFirebaseEnabled) {
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, {
          displayName: details.name,
          photoURL: details.avatar
        });
      }
      localStorage.setItem('gym_name', details.gymName);
      setCurrentUser(prev => ({
        ...prev,
        name: details.name,
        gymName: details.gymName,
        avatar: details.avatar
      }));
    } else {
      const updatedUser = {
        ...currentUser,
        name: details.name,
        gymName: details.gymName,
        avatar: details.avatar
      };
      localStorage.setItem('gym_auth_user', JSON.stringify(updatedUser));
      localStorage.setItem('gym_admin_name', details.name);
      localStorage.setItem('gym_name', details.gymName);
      localStorage.setItem('gym_admin_avatar', details.avatar);
      setCurrentUser(updatedUser);
    }
  };

  const value = {
    currentUser,
    login,
    logout,
    resetPassword,
    updateAdminProfile,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
