

import { bancoDados } from '../firebase/FirebaseConexao'
import { collection, setDoc, doc, updateDoc, deleteDoc } from 'firebase/firestore'
import { FirebaseError}  from 'firebase/app'
import { type UsuarioTipo } from '../tipos/Usuario'

export function useUsuario(){

  const criarUsuario = async (dadosUsuario: UsuarioTipo): Promise<string> => {
    let retorno = 'sucesso'
    try {
      const colecao = collection(bancoDados, 'usuarios')
      const novaReferencia = doc(colecao)
      dadosUsuario.codigo = novaReferencia.id
      await setDoc(novaReferencia, dadosUsuario)

    } catch (error) {
      error instanceof FirebaseError
        ? retorno = `Erro ao adicionar usuário! (${error.code}: ${error.message})`
        : retorno = `Erro imprevisto! (${error})`
    }
    return retorno
  }

  const alterarUsuario = async (dadosUsuario: UsuarioTipo): Promise<string> => {
    let retorno = 'sucesso'
    try {
      const usuariosReferencia = doc(bancoDados, 'usuarios', dadosUsuario.codigo)
      await updateDoc(usuariosReferencia, dadosUsuario)
    } catch (error) {     
      error instanceof FirebaseError
        ? retorno = `Erro ao alterar usuário! (${error.code}: ${error.message})`
        : retorno = `Erro imprevisto! (${error})`
    }
    return retorno
  }

  const excluirUsuario = async (codigoUsuario: string): Promise<string> => {
    let retorno = 'sucesso'
    try {
      const usuariosReferencia = doc(bancoDados, 'usuarios', codigoUsuario)
      await deleteDoc(usuariosReferencia)
    } catch (error) {     
      error instanceof FirebaseError
        ? retorno = `Erro ao excluir usuário! (${error.code}: ${error.message})`
        : retorno = `Erro imprevisto! (${error})`
    }
    return retorno
  }

  return {criarUsuario, alterarUsuario, excluirUsuario}
}
