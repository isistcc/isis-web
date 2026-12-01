import estilos from './Principal.module.css'
import { useContext } from 'react'
import { Cabecalho } from './Cabecalho'
import { Menu } from './Menu'
import { Rodape } from './Rodape'
import { Outlet } from 'react-router-dom'
import { LayoutContexto } from '../../contextos/LayoutContexto'

export function Principal(){

    const { menuAbertoContexto } = useContext(LayoutContexto)

    return(
        <div 
            className={estilos.gridConteiner}
        >
            <Cabecalho />
            <Outlet />
            <Rodape />
        </div>
    )
}