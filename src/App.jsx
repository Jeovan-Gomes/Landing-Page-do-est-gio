import { useState } from 'react'
import MenuApp from './components/comp_menu/menuApp.jsx'
import Apresent from './components/Apresent.jsx'
import Sobre from './components/Sobre.jsx'
import Recursos from './components/Recursos.jsx'
import Install from './components/Instalacao.jsx'
import Onda from './components/efect/Onda.jsx'
import Baixo from './components/footer.jsx'




function App() {

    return(
        <>
            <MenuApp /> 
            <Apresent/>
            <Sobre />
            <Recursos />
            <Baixo />

        </>
    )
}

export default App
