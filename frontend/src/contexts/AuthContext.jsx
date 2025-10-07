import React, { createContext, useContext, useState, useEffect } from 'react'
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase/config'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)

  // Google Sign-In
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider()
    try {
      const result = await signInWithPopup(auth, provider)
      const user = result.user
      
      // Check if user exists in Firestore, if not create user document
      await createUserDocument(user, 'user') // Default role is 'user'
      
      return { success: true, user }
    } catch (error) {
      console.error('Google Sign-In Error:', error)
      return { success: false, error: error.message }
    }
  }

  // Email/Password Sign-In
  const signInWithEmail = async (email, password) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password)
      return { success: true, user: result.user }
    } catch (error) {
      console.error('Email Sign-In Error:', error)
      return { success: false, error: error.message }
    }
  }

  // Email/Password Sign-Up
  const signUpWithEmail = async (email, password, name) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password)
      const user = result.user
      
      // Create user document in Firestore
      await createUserDocument(user, 'user', name)
      
      return { success: true, user }
    } catch (error) {
      console.error('Email Sign-Up Error:', error)
      return { success: false, error: error.message }
    }
  }

  // Create user document in Firestore
  const createUserDocument = async (user, role = 'user', displayName = null) => {
    try {
      const userRef = doc(db, 'users', user.uid)
      const userSnap = await getDoc(userRef)
      
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          name: displayName || user.displayName || 'Anonymous User',
          role: role,
          createdAt: new Date(),
          lastLoginAt: new Date(),
          isActive: true
        })
      } else {
        // Update last login time
        await setDoc(userRef, {
          lastLoginAt: new Date()
        }, { merge: true })
      }
    } catch (error) {
      console.error('Error creating user document:', error)
    }
  }

  // Sign Out
  const logout = async () => {
    try {
      await signOut(auth)
      setUserData(null)
      return { success: true }
    } catch (error) {
      console.error('Sign Out Error:', error)
      return { success: false, error: error.message }
    }
  }

  // Fetch user data from Firestore
  const fetchUserData = async (user) => {
    try {
      const userRef = doc(db, 'users', user.uid)
      const userSnap = await getDoc(userRef)
      
      if (userSnap.exists()) {
        const data = userSnap.data()
        setUserData(data)
        return data
      } else {
        // Create user document if it doesn't exist
        await createUserDocument(user)
        const newUserSnap = await getDoc(userRef)
        const data = newUserSnap.data()
        setUserData(data)
        return data
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
      return null
    }
  }

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user)
      
      if (user) {
        const userData = await fetchUserData(user)
        setUserData(userData)
      } else {
        setUserData(null)
      }
      
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const value = {
    currentUser,
    userData,
    loading,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    logout,
    isAdmin: userData?.role === 'admin',
    isUser: userData?.role === 'user'
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
