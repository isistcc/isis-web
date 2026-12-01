import estilos from './OrientacaoJuridica.module.css'
import { Link } from 'react-router-dom'

import CartaoApoiadoras from '../componentes/CartaoApoiadoras'
export function OrientacaoJuridica() {

    return (
        <div className={estilos.conteiner}>
            <Link
                to={'/principal/chat'}
                className={estilos.link}
            >
                <p className={estilos.texto}>{'<'} Voltar</p>
            </Link>
            <h1 className={estilos.titulo}>Orientação Jurídica</h1>
            <p className={estilos.texto}>Converse com advogadas e tire dúvidas sobre seus direitos e medidas protetivas.</p>

            <div className={estilos.conteinerCentro}>


                    <CartaoApoiadoras nome='Elisangela Freire' telefone='(19) 98823-1314' texto='' />

                    <CartaoApoiadoras nome='Samyra' telefone='(19) 99114-8708' texto='' />
            </div>
        </div>
    )
}