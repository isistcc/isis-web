import { initializeApp } from 'firebase/app'
import { getAuth, setPersistence, browserSessionPersistence } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENTID
}

// Inicializa o Firebase
const conexao = initializeApp(firebaseConfig)

// Habilita o serviço de Autenticação e Firestore
export const autenticacao = getAuth(conexao)
export const bancoDados = getFirestore(conexao)

// Configura a persistência uma única vez na inicialização
// Vincula a autenticação a guia do navegador (quando fechada finaliza a autenticação automaticamente)
setPersistence(autenticacao, browserSessionPersistence).catch((error) => {
  console.error('Erro ao configurar persistência:', error)
})