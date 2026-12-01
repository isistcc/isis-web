import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Login } from '../paginas/Login'
import { Principal } from '../componentes/layout/Principal'
import { Inicial } from '../paginas/Inicial'
import { NovoUsuario } from '../paginas/NovoUsuario'
import { BotaoPanico } from '../paginas/BotaoPanico'
import { DiarioDigital } from '../paginas/DiarioDigital'
import { Chat } from '../paginas/Chat'
import { Perfil } from '../paginas/Perfil'
import { Conta } from '../paginas/Conta'
import { ChatSala } from '../paginas/ChatSala'
import { AtendimentoPsicologico } from '../paginas/AtendimentoPsicologico'
import { OrientacaoJuridica } from '../paginas/OrientacaoJuridica'
import { RedesApoio } from '../paginas/RedesApoio'
import { Informacoes } from '../paginas/Informacoes'
import { Sobre } from '../paginas/Sobre'
import { CuidadoComigo } from '../paginas/CuidadoComigo'
import { AutonomiaIndependencia } from '../paginas/AutonomiaIndependencia'
import { Redes } from '../paginas/Redes'
import { Conhecimento } from '../paginas/Conhecimento'
import { SonhosMetas } from '../paginas/SonhosMetas'

import { RotaProtegida } from './RotaProtegida'



export function Rotas() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Login />} />
                <Route path='usuario' element={<NovoUsuario />} />

                <Route
                    path='principal'
                    element={
                        <RotaProtegida>
                            <Principal />
                        </RotaProtegida>
                    }
                >
                    <Route index element={<Inicial />} />
                    <Route path='botaoPanico' element={<BotaoPanico />} />

                    <Route path='redesApoio' element={<RedesApoio />} />

                    <Route path='informacoes' element={<Informacoes />} />

                    <Route path='sobre' element={<Sobre />} />

                    <Route path='perfil' element={<Perfil />} />
                    <Route path='conta' element={<Conta />} />

                    <Route path='chat' element={<Chat />} />
                    <Route path='chatPopular/:salaId' element={<ChatSala />} />
                    <Route path='atendimentoPsicologico' element={<AtendimentoPsicologico />} />
                    <Route path='orientacaoJuridica' element={<OrientacaoJuridica />} />

                    <Route path='diario' element={<DiarioDigital />} />
                    <Route path='cuidadoComigo' element={<CuidadoComigo />} />
                    <Route path='autonomiaIndependencia' element={<AutonomiaIndependencia />} />
                    <Route path='redes' element={<Redes />} />
                    <Route path='conhecimento' element={<Conhecimento />} />
                    <Route path='sonhosMetas' element={<SonhosMetas />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}