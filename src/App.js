import { BrowserRouter, Route, Routes } from "react-router-dom"
import Menu from "./componentes/Menu"
import Rodape from "./componentes/Rodape"
import Home from "./paginas/Home"


function App(){
  return(
    <BrowserRouter >

    <Menu />
    <Routes>

    <Route path="/" element={<Home />}>
   
      </Route>

    </Routes>
    <Rodape/>
    </BrowserRouter>
  )
}

export default App