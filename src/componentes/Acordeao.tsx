import estilos from './Acordeao.module.css'
import type { ReactNode } from 'react'

interface AcordeaoProps {
    id: number
    titulo: string
    children: ReactNode
    abertoId: number | null
    onToggle: (id: number) => void
}

export function Acordeao({ id, titulo, children, abertoId, onToggle }: AcordeaoProps) {
    const aberto = abertoId === id

    return (
        <div className={estilos.accordion}>
            <div className={aberto ? estilos.headerAberto : estilos.header}
                onClick={() => onToggle(id)}
            >
                    <h1 className={estilos.titulo}>
                        {titulo}
                    </h1>
                    <p className={estilos.seta}>{aberto ? '▲' : '▼'}</p>
            </div>
            <div className={`${estilos.corpo} ${aberto ? estilos.corpoAberto : ''}`}>
                <p className={estilos.texto}>
                    {children}
                </p>
            </div>
        </div>
    )
}