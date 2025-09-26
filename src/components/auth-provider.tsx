
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { AuthContext } from '@/hooks/use-auth';
import type { User as AppUser } from '@/types';
import { onAuthStateChanged, User as FirebaseUser, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        try {
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            setUser({ id: userDoc.id, ...userDoc.data() } as AppUser);
          } else {
            // This case might happen if user record in Auth exists but not in Firestore.
            // This can happen with OAuth providers on first login.
            // We create the user document here.
            console.warn("User document not found in Firestore for UID, creating one:", firebaseUser.uid);
             const newUser: AppUser = {
                id: firebaseUser.uid,
                name: firebaseUser.displayName || 'New User',
                email: firebaseUser.email || `${firebaseUser.uid}@repherrel.com`, // Fallback email
                role: 'referrer', // Assume OAuth logins are referrers
                isVerified: false,
                isSubscribed: false,
                avatarUrl: firebaseUser.photoURL || `https://i.pravatar.cc/150?u=${firebaseUser.uid}`,
            };
            await setDoc(userDocRef, newUser);
            setUser(newUser);
          }
        } catch (error) {
          console.error("Error fetching user data from Firestore:", error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setIsLoaded(true);
    });

    return () => unsubscribe();
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<AppUser> => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const userDocRef = doc(db, 'users', userCredential.user.uid);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
      const userData = { id: userDoc.id, ...userDoc.data() } as AppUser;
      setUser(userData);
      return userData;
    } else {
      throw new Error("User data not found in Firestore.");
    }
  }, []);

  const register = useCallback(async (name: string, email: string, password: string): Promise<AppUser> => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;
    
    // For this app, new email registrations are always 'seeker'
    const newUser: AppUser = {
      id: firebaseUser.uid,
      name,
      email: firebaseUser.email!,
      role: 'seeker',
      isVerified: false,
      isSubscribed: false,
      avatarUrl: `https://i.pravatar.cc/150?u=${firebaseUser.uid}` // Default avatar
    };

    const userDocRef = doc(db, 'users', firebaseUser.uid);
    await setDoc(userDocRef, newUser);
    setUser(newUser);
    return newUser;
  }, []);


  const logout = useCallback(async () => {
    await auth.signOut();
    setUser(null);
  }, []);
  
  const updateUser = (updatedData: Partial<AppUser>) => {
    if (user) {
      setUser(prevUser => ({...prevUser!, ...updatedData}));
    }
  };


  const value = { user, login, register, logout, isLoaded, updateUser };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

    
