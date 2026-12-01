import { useContext } from 'react'
import { FirebaseError } from 'firebase/app'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updateEmail,
  updatePassword,
  deleteUser, 
  type UserCredential,
  type User
} from 'firebase/auth'
import { autenticacao } from '../firebase/FirebaseConexao'
import { AutenticacaoContexto } from '../contextos/AutenticacaoContexto'

export function useAutenticacao() {


  const autenticacaoContexto = useContext(AutenticacaoContexto)

  if (autenticacaoContexto === undefined) {
    throw new Error('Falta o <AutenticacaoProvider> na aplicação!')
  }

  const { usuario, carregando } = autenticacaoContexto


  const criarAutenticacaoUsuario = async (email: string, senha: string): Promise<UserCredential | string> => {
    try {
      return await createUserWithEmailAndPassword(autenticacao, email, senha)
    } catch (error) {
      let retorno = ''
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case 'auth/email-already-in-use':
            retorno = 'E-mail já utilizado por outra conta.'
            break
          case 'auth/weak-password':
            retorno = 'A senha informada é muito fraca.'
            break
          case 'auth/invalid-email':
            retorno = 'O e-mail informado é inválido.'
            break
          default:
            retorno = `Erro ao criar conta: ${error.message}`
        }
      } else {
        retorno = 'Erro imprevisto ao criar usuário.'
      }
      return retorno
    }
  }


  const alterarAutenticacaoUsuario = async (
    usuarioAtual: User, 
    emailAtual: string, 
    senhaAtual: string, 
    novoEmail: string, 
    novaSenha: string
  ): Promise<string> => {

    let retorno = 'sucesso'

    try {    
      const credencial = EmailAuthProvider.credential(emailAtual, senhaAtual)
      await reauthenticateWithCredential(usuarioAtual, credencial)
      
      if (novoEmail && novoEmail !== usuarioAtual.email) {
        await updateEmail(usuarioAtual, novoEmail)
      }

      if (novaSenha) {
        await updatePassword(usuarioAtual, novaSenha)
      } 

    } catch (error) {
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case 'auth/wrong-password':
          case 'auth/invalid-credential':
            retorno = 'Senha atual incorreta.'
            break
          case 'auth/requires-recent-login':
            retorno = 'Sua sessão expirou. Faça login novamente antes de alterar seus dados.'
            break
          default:
            retorno = `Erro ao alterar dados: ${error.message}`
        }
      } else {
        retorno = 'Erro imprevisto ao alterar credenciais.'
      }
    }
    return retorno
  }


  const excluirAutenticacaoUsuario = async (
    usuario: User, 
    email: string, 
    senha: string
  ): Promise<string> => {

    let retorno = 'sucesso'

    try {    
      const credencial = EmailAuthProvider.credential(email, senha)
      await reauthenticateWithCredential(usuario, credencial)

      await deleteUser(usuario)

    } catch (error) {
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case 'auth/wrong-password':
          case 'auth/invalid-credential':
            retorno = 'Senha incorreta.'
            break
          case 'auth/requires-recent-login':
            retorno = 'Sua sessão expirou. Faça login novamente antes de excluir sua conta.'
            break
          default:
            retorno = `Erro ao excluir autenticação: ${error.message}`
            break
        }
      } else {
        retorno = 'Erro imprevisto ao excluir autenticação.'
      }
    }

    return retorno
  }


  const usuarioAutenticado = (): User | null => {
    return autenticacao.currentUser
  }


  const validarUsuario = async (email: string, senha: string): Promise<string> => {

    let retorno = 'sucesso'

    try {
      await signInWithEmailAndPassword(autenticacao, email, senha)

    } catch (error) {
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case 'auth/invalid-credential':
          case 'auth/user-not-found':
          case 'auth/wrong-password':
            retorno = 'E-mail ou senha inválidos.'
            break
          case 'auth/too-many-requests':
            retorno = 'Muitas tentativas malsucedidas. Tente novamente mais tarde.'
            break
          default:
            retorno = `Erro na autenticação: ${error.message}`
        }
      } else {
        retorno = 'Erro imprevisto ao realizar login.'
      }
    }
    return retorno
  }

  const deslogar = async (): Promise<string> => {

    let retorno = 'sucesso'

    try {
      await signOut(autenticacao)

    } catch (error) {
      if (error instanceof FirebaseError) {
        retorno = `Erro ao deslogar: ${error.message}`
      } else {
        retorno = 'Erro imprevisto ao fazer logout.'
      }
    }
    return retorno
  }

  return {
    criarAutenticacaoUsuario,
    alterarAutenticacaoUsuario,
    excluirAutenticacaoUsuario,
    usuarioAutenticado,
    validarUsuario,
    deslogar,
    usuario,
    carregando
  }
}