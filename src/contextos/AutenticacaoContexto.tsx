import { createContext, useEffect, useState, type ReactNode } from 'react'
import { type UsuarioTipo } from '../tipos/Usuario'
import { autenticacao, bancoDados } from '../firebase/FirebaseConexao'
import { onAuthStateChanged } from 'firebase/auth'
import { collection, getDocs, query, where } from 'firebase/firestore'

type AutenticacaoContextoTipo = {
  usuario: UsuarioTipo | null
  carregando: boolean
}

interface AutenticacaoProviderProps {
  children: ReactNode
}

export const AutenticacaoContexto = createContext<AutenticacaoContextoTipo | undefined>(undefined)

export function AutenticacaoProvider({ children }: AutenticacaoProviderProps) {
  const [usuario, setUsuario] = useState<UsuarioTipo | null>(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(autenticacao, async (usuarioFirebase) => {
      setCarregando(true)

      try {
        if (usuarioFirebase) {
          const colecao = collection(bancoDados, 'usuarios')
          const consulta = query(colecao, where('autenticacao', '==', usuarioFirebase.uid))
          const usuariosAtuais = await getDocs(consulta)

          if (!usuariosAtuais.empty) {
            const usuarioEncontrado = usuariosAtuais.docs[0]
            const dados = usuarioEncontrado.data()

            const usuarioDados: UsuarioTipo = {
              codigo: dados.codigo,
              autenticacao: dados.autenticacao,
              nome: dados.nome,
              email: dados.email,
              senha: dados.senha,
            }

            setUsuario(usuarioDados)
          } else {
            console.error("Nenhum documento cadastrado no Firestore para a credencial Authentication:", usuarioFirebase.uid)
            setUsuario(null)
          }
        } else {
          setUsuario(null)
        }
      } catch (error) {
        console.error("Erro ao buscar dados do usuário no Firestore:", error)
        setUsuario(null)
      } finally {
        
        setCarregando(false)
      }
    })

    return () => unsubscribe()
  }, [])

  return (
    <AutenticacaoContexto.Provider value={{ usuario, carregando }}>
      {children}
    </AutenticacaoContexto.Provider>
  )
}