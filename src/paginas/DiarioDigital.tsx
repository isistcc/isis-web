import estilos from './DiarioDigital.module.css'
import { Link, useNavigate } from 'react-router-dom'
import { useRef, useState, type ChangeEvent } from 'react'
import { type RegistroTipo } from '../tipos/Registro'

import cofre from './../assets/icones/cofre.png'
import feliz from './../assets/icones/risada.png'
import bem from './../assets/icones/sorrir.png'
import neutra from './../assets/icones/inexpressivo.png'
import triste from './../assets/icones/desapontado.png'
import irritada from './../assets/icones/nervoso.png'
import autocuidado from './../assets/icones/autocuidado.png'
import brilhos from './../assets/icones/brilhos.png'
import coracao from './../assets/icones/coracao.png'
import estrela from './../assets/icones/estrela.png'
import livro from './../assets/icones/livro.png'
import maleta from './../assets/icones/maleta.png'
import pessoas from './../assets/icones/pessoas.png'

import { FiPaperclip } from "react-icons/fi";
import { HiOutlinePencil } from "react-icons/hi2";
import { LuPencilLine } from "react-icons/lu";
import { TbTrashX } from "react-icons/tb";


const humores = [
    { nome: 'Feliz', icone: feliz },
    { nome: 'Bem', icone: bem },
    { nome: 'Neutra', icone: neutra },
    { nome: 'Triste', icone: triste },
    { nome: 'Irritada', icone: irritada },
]

const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']

function formatarData(data: Date) {
    return `${data.getDate()} de ${meses[data.getMonth()]} de ${data.getFullYear()}`
}

export function DiarioDigital() {
    const inputArquivoRef = useRef<HTMLInputElement>(null)
const [arquivos, setArquivos] = useState<File[]>([])

function abrirSeletor() {
    inputArquivoRef.current?.click()
}

function aoSelecionarArquivos(e: ChangeEvent<HTMLInputElement>) {
    const novos = Array.from(e.target.files ?? [])
    if (novos.length === 0) return
    setArquivos((atuais) => [...atuais, ...novos])
    e.target.value = ''
}

function removerArquivo(indice: number) {
    setArquivos((atuais) => atuais.filter((_, i) => i !== indice))
}
    
    const [humor, setHumor] = useState<string | null>(null)
    const [texto, setTexto] = useState('')
    const [registros, setRegistros] = useState<RegistroTipo[]>([])
    const [editandoId, setEditandoId] = useState<string | null>(null)
    const [dataEdicao, setDataEdicao] = useState<Date>(new Date())

    function limparFormulario() {
        setHumor(null)
        setTexto('')
        setEditandoId(null)
    }


    function salvarRegistro() {
        const textoLimpo = texto.trim()
        if (!textoLimpo) return

        if (editandoId) {
            setRegistros((atuais) =>
                atuais.map((r) => r.id === editandoId ? { ...r, texto: textoLimpo, humor } : r)
            )
        } else {
            const novo: RegistroTipo = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                texto: textoLimpo,
                data: new Date(),
                humor,
            }
            setRegistros((atuais) => [novo, ...atuais])
        }
        limparFormulario()
    }

    function editarRegistro(registro: RegistroTipo) {
        setEditandoId(registro.id)
        setDataEdicao(registro.data)
        setTexto(registro.texto)
        setHumor(registro.humor)
    }

    function excluirRegistro(id: string) {
        setRegistros((atuais) => atuais.filter((r) => r.id !== id))
        if (editandoId === id) limparFormulario()
    }

    const navegacao = useNavigate()
    const cuidadoComigo = () => {
        navegacao('/principal/cuidadoComigo')
    }
    const redes = () => {
        navegacao('/principal/redes')
    }
    const sonhosMetas = () => {
        navegacao('/principal/sonhosMetas')
    }
    const conhecimento = () => {
        navegacao('/principal/conhecimento')
    }
    const autonomiaIndependencia = () => {
        navegacao('/principal/autonomiaIndependencia')
    }

    return (
        <div className={estilos.conteiner}>
            <Link
                className={estilos.link}
                to={'/principal'}
            >
                <p className={estilos.texto1}>{'< Voltar'}</p>
            </Link>
            <h1 className={estilos.titulo}>Diário Digital</h1>
            <p className={estilos.texto1}>Registre seus dias, sentimentos e progressos. Escrever pode ajudar você a se fortalecer e acompanhar sua jornada.</p>

            <div className={estilos.cartao}>
                <img
                    src={cofre}
                    className={estilos.imagem}
                />
                <div>
                    <h1 className={estilos.subtitulo1}>Cofre digital</h1>
                    <p className={estilos.texto2}>Faça upload de fotos, áudios e documentos que apenas você terá acesso.</p>
                </div>
            </div>


            <button type="button" className={estilos.cartao} onClick={abrirSeletor}>
                <FiPaperclip size={40} color="var(--cor-primaria-base)" />
                <div>
                    <p className={estilos.po2}>
                        Clique aqui para anexar suas fotos, vídeos ou documentos...
                    </p>
                </div>
            </button>

            <input
                ref={inputArquivoRef}
                type="file"
                multiple
                hidden
                accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
                onChange={aoSelecionarArquivos}
            />

            {arquivos.length > 0 && (
                <ul className={estilos.listaArquivos}>
                    {arquivos.map((arquivo, i) => (
                        <li key={`${arquivo.name}-${i}`} className={estilos.itemArquivo}>
                            <span className={estilos.po1}>{arquivo.name}</span>
                            <button
                                type="button"
                                className={estilos.acaoRegistro}
                                onClick={() => removerArquivo(i)}
                                aria-label={`Remover ${arquivo.name}`}
                            >
                                <TbTrashX size={24} color="var(--cor-primaria-escura)" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}



            <div className={estilos.cartaoHumor}>
                <div>
                    <h1 className={estilos.subtitulo1}>Como você está hoje?</h1>
                    <p className={estilos.texto1}> Escolha seu estado de espírito </p>
                </div>

                <div className={estilos.lista}>
                    {humores.map((h) => (
                        <button
                            key={h.nome}
                            onClick={() => setHumor(humor === h.nome ? null : h.nome)}
                            className={`${estilos.conteinerIconeEspirito} ${humor === h.nome ? estilos.humorSelecionado : ''}`}
                        >
                            <img style={{ width: 80, height: 80 }} src={h.icone} />
                            <p className={estilos.textoRoxo}>{h.nome}</p>
                        </button>
                    ))}
                </div>
            </div>

            <div className={estilos.cartaoHumor}>
                <h1 className={estilos.subtitulo1}>Escreva sobre seu dia</h1>
                <p className={estilos.dataCampo}>{formatarData(editandoId ? dataEdicao : new Date())}</p>
                <div className={estilos.campo}>
                    <textarea
                        className={estilos.texto1}
                        placeholder="Como foi o seu dia? Conte o que sente, o que aconteceu ou o que deseja lembrar..."
                        value={texto}
                        onChange={(e) => setTexto(e.target.value)}
                    />
                    <p className={estilos.texto1}></p>
                </div>
                <div className={estilos.lista}>
                    <button
                        className={`${estilos.botaoRosa} ${!texto.trim() ? estilos.botaoDesativado : ''}`}
                        disabled={!texto.trim()}
                        onClick={salvarRegistro}
                    >
                        <HiOutlinePencil
                            size={40}
                            color="var(--cor-terciaria-fundo)"
                        />
                        <p>{editandoId ? 'Atualizar registro' : 'Salvar registro'}</p>
                    </button>

                    {editandoId && (
                        <button className={estilos.botaoCancelar} onClick={limparFormulario}>
                            <p className={estilos.textoRoxo}>Cancelar edição</p>
                        </button>
                    )}
                </div>
            </div>

            <h1 className={estilos.subtitulo1}>Seus registros</h1>
            {registros.length === 0 && (
                <p className={estilos.texto1}>Você ainda não tem registros. Escreva sobre seu dia acima e salve.</p>
            )}
            {registros.map((registro) => {
                const humorRegistro = humores.find((h) => h.nome === registro.humor)
                return (
                    <div key={registro.id} className={estilos.campoLinha}>
                        {humorRegistro && (
                            <div className={estilos.conteinerIconeEspirito}>
                                <img
                                    style={{ width: 80, height: 80 }}
                                    src={humorRegistro.icone} />
                                <p className={estilos.textoRoxo}>{humorRegistro.nome}</p>
                            </div>
                        )}
                        <div className={estilos.conteudoRegistro}>
                            <div className={estilos.corpoRegistro}>
                                <p className={estilos.dataRegistro}>{formatarData(registro.data)}</p>
                                <p className={estilos.texto}>{registro.texto}</p>
                            </div>
                            <div className={estilos.acoesRegistro}>
                                <button className={estilos.opcoesRegistro} onClick={() => editarRegistro(registro)}>
                                    <LuPencilLine
                                        size={40}
                                        color="var(--cor-primaria-escura)"
                                    />
                                    <p className={estilos.texto2}>Editar</p>
                                </button>

                                <button className={estilos.opcoesRegistro} onClick={() => excluirRegistro(registro.id)}>
                                    <TbTrashX
                                        size={40}
                                        color="var(--cor-primaria)" />
                                    <p className={estilos.texto2}>Excluir</p>
                                </button>
                            </div>
                        </div>
                    </div>
                )
            })}

            <h1 className={estilos.subtitulo1}>Etapas do seu plano de reconstrução</h1>

            <button
                className={estilos.cartao}
                onClick={cuidadoComigo}
            >
                <div className={estilos.conteinerIconesRosa}>
                    <img src={autocuidado}
                        className={estilos.imagem}
                    />
                </div>
                <div>
                    <h3 className={estilos.subtitulo1}>Cuidado Comigo</h3>
                    <p className={estilos.texto1}>Priorize sua saúde mental e física.
                        Reconheça seu valor e pratique o autocuidado.</p>
                </div>
            </button>

            <button
                className={estilos.cartao}
                onClick={conhecimento}
            >
                <div className={estilos.conteinerIconesRoxo}>
                    <img src={livro}
                        className={estilos.imagem}
                    />
                </div>
                <div>
                    <h3 className={estilos.subtitulo1}>Conhecimento e informação</h3>
                    <p className={estilos.texto1}>Aprenda sobre seus direitos, tipos de violência
                        e como se proteger.</p>
                </div>
            </button>

            <button
                className={estilos.cartao}
                onClick={autonomiaIndependencia}
            >
                <div className={estilos.conteinerIconesRosa}>
                    <img src={maleta}
                        className={estilos.imagem}
                    />
                </div>
                <div>
                    <h3 className={estilos.subtitulo1}>Autonomia e independência</h3>
                    <p className={estilos.texto1}>Conquiste autonomia financeira, profissional
                        e fortaleça sua independência.</p>
                </div>
            </button>

            <button
                className={estilos.cartao}
                onClick={redes}
            >
                <div className={estilos.conteinerIconesRoxo}>
                    <img src={pessoas}
                        className={estilos.imagem}
                    />
                </div>
                <div>
                    <h3 className={estilos.subtitulo1}>Rede de apoio</h3>
                    <p className={estilos.texto1}>Construa e fortaleça sua rede de apoio
                        com pessoas que te acolhem.</p>
                </div>
            </button>

            <button
                className={estilos.cartao}
                onClick={sonhosMetas}
            >
                <div className={estilos.conteinerIconesRosa}>
                    <img src={estrela}
                        className={estilos.imagem}
                    />
                </div>
                <div>
                    <h3 className={estilos.subtitulo1}>Novos sonhos e metas</h3>
                    <p className={estilos.texto1}>Recomece, realize seus sonhos e construa
                        o futuro que você merece.</p>
                </div>
            </button>

            <div className={estilos.conteinerRoxo}>
                <div className={estilos.conteinerIconeRoxo}>
                    <img src={brilhos}
                        className={estilos.imagem}
                    />
                </div>
                <div>
                    <h3 className={estilos.subtitulo1}>Motivação do dia</h3>
                    <p className={estilos.texto1}>Você já enfrentou muitas coisas e sobreviveu.
                        Você é mais forte do que imagina.</p>
                </div>
                <div className={estilos.direita}>
                    <img src={coracao} className={estilos.imagem} />
                </div>
            </div>
        </div>
    )
}