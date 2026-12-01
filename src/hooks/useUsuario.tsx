/*
  Observações:

  Na criação do usuário, armazenar o código em um campo tem objetivo meramente didático.
  Em etapas seguintes deixará mais clara a relação entre o usuário e suas avaliações (de filmes).
  O usuario poderia ser armazenado diretamente com a função addDoc().

  Em uma situação real é recomendável proteger a senha do usuário (com criptografia, por exemplo)
  ou não gravando ela no Firestore (já que é a mesma senha do Authentication)
*/

import { bancoDados } from '../firebase/FirebaseConexao'
import { collection, setDoc, doc, updateDoc, deleteDoc } from 'firebase/firestore'
import { FirebaseError}  from 'firebase/app'
import { type UsuarioTipo } from '../tipos/Usuario'

// As funções de manipulação de usuários serão disponibilizadas como um Custom Hook
export function useUsuario(){

  const criarUsuario = async (dadosUsuario: UsuarioTipo): Promise<string> => {
    let retorno = 'sucesso'
    try {
      // Consulta ou cria a coleção
      const colecao = collection(bancoDados, 'usuarios')
      // Gera uma referência de documento com um ID único antecipadamente
      const novaReferencia = doc(colecao)
      // Recupera o id gerado e armazena no campo codigo
      dadosUsuario.codigo = novaReferencia.id
      // Grava no banco de dados com UMA ÚNICA chamada no Firestore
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
      // Consulta o documento a ser alterado
      const usuariosReferencia = doc(bancoDados, 'usuarios', dadosUsuario.codigo)
      // Atualiza (altera) o documento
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
      // Consulta o documento a ser alterado
      const usuariosReferencia = doc(bancoDados, 'usuarios', codigoUsuario)
      // Exclui o documento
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
