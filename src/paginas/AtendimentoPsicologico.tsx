import estilos from './AtendimentoPsicologico.module.css'
import { Link } from 'react-router-dom'

import CartaoApoiadoras from '../componentes/CartaoApoiadoras'

export function AtendimentoPsicologico() {

    return (
        <div className={estilos.conteiner}>
            <Link
                to={'/principal/chat'}
                className={estilos.link}
            >
                <p className={estilos.texto}>{'<'} Voltar</p>
            </Link>
            <h1 className={estilos.titulo}>Atendimento Psicologico</h1>
            <p className={estilos.texto}>Aqui você encontra psicólogas especializadas em violência contra mulher.</p>

            <div className={estilos.conteinerCentro}>

            
                    <CartaoApoiadoras nome='Aline Pereira'
                        telefone='(11) 95807-3338'
                        texto='Psicóloga Sistêmica e Perinatal. Atendimento de adolescentes, adultos, adultos, idosos, casal, família, gestantes'
                    />


                    <CartaoApoiadoras nome='Débora'
                        telefone='(19) 99206-9614'
                        texto=''
                    />

            </div>
        </div>
    )
}