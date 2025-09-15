// src/firebase/init.js
import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyD0exvYepj4p9AjaadCF2p2yMRH1CY_nLU',
  authDomain: 'week7-zhenyangai.firebaseapp.com',
  projectId: 'week7-zhenyangai',
  storageBucket: 'week7-zhenyangai.firebasestorage.app',
  messagingSenderId: '952384128547',
  appId: '1:952384128547:web:6222ed3791994595325396',
}


const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)

export const firebaseApp = app
export const auth = getAuth(app)
export const db = getFirestore(app)
