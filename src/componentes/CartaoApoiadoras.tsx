import estilos from './CartaoApoiadoras.module.css'
import { type ApoiadoraTipo } from '../tipos/Apoiadora'

import elipse from '../assets/imagens/elipse.png'

export default function CartaoApoiadoras({ nome, texto, telefone, foto}: ApoiadoraTipo) {
    return (
        <div className={estilos.cartao}>
            <img src={foto ? foto : elipse} />
                <div className={estilos.conteinerTexto}>
                    <div className={estilos.cabecalho}>
                        <p className={estilos.rotulo}>{nome}</p>
                        <p className={estilos.telefone}>{telefone}</p>
                    </div>
                    <p className={estilos.texto}>{texto}</p>
                </div>
        </div>

        
    )
}