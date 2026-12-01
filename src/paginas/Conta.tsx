import estilos from './Conta.module.css'
import { Link } from 'react-router-dom'
import elipse from '../assets/imagens/elipse.png'

import { useContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { LayoutContexto } from '../contextos/LayoutContexto'
import { type UsuarioTipo } from '../tipos/Usuario'
import { useAutenticacao } from '../hooks/useAutenticacao'
import { ModalMensagem } from '../componentes/ModalMensagem'
import { ModalConfirmacao } from '../componentes/ModalConfirmacao'
import { useNavigate } from 'react-router-dom'
import { useUsuario } from '../hooks/useUsuario'

type FormValues = {
    nome: string
    email: string
    senha: string
}

const contaSchema = z.object({
    nome: z.string()
        .min(2, 'Mínimo de 2 caracteres.')
        .max(25, 'Máximo de 25 caracteres.'),

    email: z.email({ message: 'Informe um e-mail válido.' }),

    senha: z.string()
        .length(6, { message: 'Informe uma senha com 6 caracteres.' }),
})

export function Conta() {

    // Modal de Mensagem
    const [modalMensagemVisivel, setModalMensagemVisivel] = useState(false)
    const [modalMensagemTitulo, setModalMensagemTitulo] = useState('')
    const [modalMensagemTexto, setModalMensagemTexto] = useState('')

    // Modal de Confirmação
    const [modalConfirmacaoVisivel, setModalConfirmacaoVisivel] = useState(false)
    const [modalConfirmacaoTitulo, setModalConfirmacaoTitulo] = useState('')
    const [modalConfirmacaoTexto, setModalConfirmacaoTexto] = useState('')
    const [acaoPendente, setAcaoPendente] = useState('')

    // Dados do formulário até confirmação
    const [dadosFormulario, setDadosFormulario] = useState<FormValues | null>(null)

    // Controle para funções assíncronas
    const [carregandoAlteracao, setCarregandoAlteracao] = useState(false)
    const [carregandoExclusao, setCarregandoExclusao] = useState(false)
    const [acaoConcluida, setAcaoConcluida] = useState(false)

    // Para alinhamento do formulário em relação ao menu lateral (aberto ou fechado)
    const { menuAbertoContexto } = useContext(LayoutContexto)

    // Funções e dados da autenticação
    const {
        usuario,
        usuarioAutenticado,
        alterarAutenticacaoUsuario,
        excluirAutenticacaoUsuario,
        deslogar
    } = useAutenticacao()

    // Funções de persistência do Firestore
    const { alterarUsuario, excluirUsuario } = useUsuario()

    // react-hook-form e zod
    const {
        register, handleSubmit, formState: { errors }, setValue
    } = useForm<FormValues>(
        { resolver: zodResolver(contaSchema) }
    )

    // react-router-dom
    const navegacao = useNavigate()

    // Carrega formulário com os dados do usuário autenticado
    useEffect(() => {

        if (usuario) {
            setValue('nome', usuario.nome)
            setValue('email', usuario.email)
            setValue('senha', usuario.senha)
        }

    }, [usuario])


    // Solicita confirmação para alteração
    const solicitarAlteracao = (data: FormValues) => {
        setDadosFormulario(data)
        setAcaoPendente('Alterar')
        setModalConfirmacaoTitulo('Confirmar Alteração')
        setModalConfirmacaoTexto('Tem certeza de que deseja salvar as alterações no seu perfil?')
        setModalConfirmacaoVisivel(true)
    }


    const atualizarUsuario = async (dados: FormValues) => {
        setCarregandoAlteracao(true)
        try {

            // Alteração no Firestore

            // Obtém os dados a serem alterados 
            const dadosAtualizados: UsuarioTipo = {
                codigo: String(usuario?.codigo),
                autenticacao: String(usuario?.autenticacao),
                nome: dados.nome,
                email: dados.email,
                senha: dados.senha,
            }

            // Executa a alteração no Firestore
            let retornoFirestore = await alterarUsuario(dadosAtualizados)

            if (retornoFirestore == 'sucesso') {

                // Alteração no Authentication

                // Obtém a autenticação atual como User (formato necessário para alteração no Authentication)
                const usuarioAuthentication = usuarioAutenticado()

                // Perfil é uma página protegida, portanto, não há possibilidade de não haver um usuário autenticado,
                // mas, o TypeScript exige a verifcação
                if (!usuarioAuthentication) {
                    setModalMensagemTexto('Sessão expirada ou usuário não identificado. Faça login novamente.')
                    setAcaoConcluida(false)
                    return
                }

                // Executa alteração no Authentication
                let retornoAutenticacao = await alterarAutenticacaoUsuario(
                    usuarioAuthentication,
                    usuario?.email ?? '',
                    usuario?.senha ?? '',
                    dados.email,
                    dados.senha
                )

                if (retornoAutenticacao == 'sucesso') {
                    // Se as duas alterações ocorreram com sucesso
                    setModalMensagemTexto('Usuário alterado com sucesso!')
                    setAcaoConcluida(true)
                } else {
                    setModalMensagemTexto(`Falha ao alterar credenciais: ${retornoAutenticacao}`)
                    setAcaoConcluida(false)
                }
            } else {
                setModalMensagemTexto(`Falha ao alterar dados no Firestore: ${retornoFirestore}`)
                setAcaoConcluida(false)
            }
        } catch (error) {
            setModalMensagemTexto('Erro inesperado ao alterar perfil.')
            setAcaoConcluida(false)
        } finally {
            setCarregandoAlteracao(false)
            exibirModal()
        }
    }


    // Solicita confirmação para exclusão
    const solicitarExclusao = () => {
        setAcaoPendente('Excluir')
        setModalConfirmacaoTitulo('Confirmar Exclusão')
        setModalConfirmacaoTexto('Tem certeza de que deseja excluir permanentemente sua conta?')
        setModalConfirmacaoVisivel(true)
    }

    const removerUsuario = async () => {
        setCarregandoExclusao(true)
        try {

            // Alteração no Firestore

            // Exclui os dados do usuário do Firestore
            let retornoFirestore = await excluirUsuario(String(usuario?.codigo))

            if (retornoFirestore == 'sucesso') {

                // Alteração no Authentication

                // Obtém a autenticação atual como User (formato necessário para alteração no Authentication)
                const usuarioAuthentication = usuarioAutenticado()

                // Perfil é uma página protegida, portanto, não há possibilidade de não haver um usuário autenticado,
                // mas, o TypeScript exige a verifcação
                if (!usuarioAuthentication) {
                    setModalMensagemTexto('Sessão expirada ou usuário não identificado. Faça login novamente.')
                    setAcaoConcluida(false)
                    return
                }

                // Exclui credenciais no Authentication
                let retornoAutenticacao = await excluirAutenticacaoUsuario(
                    usuarioAuthentication,
                    usuario?.email ?? '',
                    usuario?.senha ?? '',
                )

                if (retornoAutenticacao === 'sucesso') {
                    // Se as duas exclusões ocorreram com sucesso
                    setModalMensagemTexto('Sua conta foi excluída com sucesso.')
                    setAcaoConcluida(true)
                } else {
                    setModalMensagemTexto(`Falha ao excluir credenciais: ${retornoAutenticacao}`)
                    setAcaoConcluida(false)
                }
            } else {
                setModalMensagemTexto(`Erro ao excluir perfil do banco de dados: ${retornoFirestore}`)
                setAcaoConcluida(false)
            }
        } catch (error) {
            setModalMensagemTexto('Erro inesperado ao excluir perfil.')
            setAcaoConcluida(false)
        } finally {
            setCarregandoExclusao(false)
            exibirModal()
        }
    }


    // Executa a "ação pendente" (Alteração ou Exclusão)
    const executarAcaoConfirmada = async () => {

        setModalConfirmacaoVisivel(false)

        if (acaoPendente == 'Alterar' && dadosFormulario) {
            await atualizarUsuario(dadosFormulario)

        } else if (acaoPendente == 'Excluir') {
            await removerUsuario()
        }

        // Limpa a ação pendente
        setAcaoPendente('')
        setDadosFormulario(null)
    }


    const cancelarAcao = () => {
        setModalConfirmacaoVisivel(false)
        setAcaoPendente('')
        setDadosFormulario(null)
    }


    const exibirModal = () => {
        setModalMensagemTitulo('Perfil do usuário')
        setModalMensagemVisivel(true)
    }

    const ocultarModal = async () => {
        setModalMensagemVisivel(false)

        if (acaoConcluida) {
            await deslogar()
            navegacao('/', { replace: true })
        }
    }

    return (
        <div className={estilos.conteiner}>
            <Link
                to={'/principal/perfil'}
                className={estilos.link}
            >
                <p className={estilos.texto}>{'<'} Voltar</p>
            </Link>


            <h1 className={estilos.titulo}>Minha Conta</h1>
            <div className={estilos.conteinerCentro}>
                <div className={estilos.conteinerImagem}>
                    <img src={elipse} className={estilos.imagem} />
                </div>

                <form
                    className={estilos.formulario}
                    style={{ marginLeft: menuAbertoContexto ? '-175px' : '-70px' }}
                    onSubmit={handleSubmit(solicitarAlteracao)}
                >
                    <input
                        {...register('nome')}
                        className={estilos.campo}
                        placeholder='Nome'
                    /> 
                    {errors.nome && <p className={estilos.mensagem}>{errors.nome.message}</p>}

                    <input
                        {...register('email')}
                        className={estilos.campo}
                        placeholder='E-mail'
                    />
                    {errors.email && <p className={estilos.mensagem}>{errors.email.message}</p>}

                    <input
                        {...register('senha')}
                        className={estilos.campo}
                        placeholder='Nova Senha (deixe em branco para manter a atual)'
                        type='password'
                    />
                    {errors.senha && <p className={estilos.mensagem}>{errors.senha.message}</p>}


                    <button
                        type="submit"
                        className={estilos.botao}
                        disabled={carregandoAlteracao}
                    >
                        {carregandoAlteracao ? 'Editando...' : 'Editar'}
                    </button>

                    <button
                        type="button"
                        className={estilos.botao}
                        onClick={solicitarExclusao}
                        disabled={carregandoExclusao}
                    >
                        {carregandoExclusao ? 'Excluindo...' : 'Excluir'}
                    </button>
                </form>

                <ModalConfirmacao
                    exibir={modalConfirmacaoVisivel}
                    titulo={modalConfirmacaoTitulo}
                    texto={modalConfirmacaoTexto}
                    confirmar={executarAcaoConfirmada}
                    cancelar={cancelarAcao}
                />

                <ModalMensagem
                    exibir={modalMensagemVisivel}
                    ocultar={ocultarModal}
                    titulo={modalMensagemTitulo}
                    texto={modalMensagemTexto}
                />
            </div>
        </div>
    )
}