'use client';

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: 'studio-9874049912-a2225',
  appId: '1:928135460428:web:9e7fd0a69c9638ad59a6e9',
  apiKey: 'AIzaSyC53iVcVbDdNOkJRaycMRsXovbiI4JUg_M',
  authDomain: 'studio-9874049912-a2225.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '928135460428',
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
