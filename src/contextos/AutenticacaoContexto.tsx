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
  // Estado compartilhado no contexto com os dados do usuário autenticado
  const [usuario, setUsuario] = useState<UsuarioTipo | null>(null)
  // Utilizado para que os componentes protegidos esperem a checagem do Firebase
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    // Observa o Firebase em segundo plano verificando se exite um usuário autenticado
    const unsubscribe = onAuthStateChanged(autenticacao, async (usuarioFirebase) => {
      // O "carregamento" fica ativo durante a busca no Firestore
      setCarregando(true)

      try {
        // Se encontrar um usuario no authentication
        if (usuarioFirebase) {
          // Consulta o documento do usuário no Firestore filtrando pelo UID da autenticação
          const colecao = collection(bancoDados, 'usuarios')
          const consulta = query(colecao, where('autenticacao', '==', usuarioFirebase.uid))
          const usuariosAtuais = await getDocs(consulta)

          // Por segurança, verifica se a lista (retorna sempre um vetor) não está vazia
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
        // Libera o bloqueio de "carregamento" (com sucesso ou erro)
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