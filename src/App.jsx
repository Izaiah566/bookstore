import './index.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Books from './pages/Books'
import Contact from './pages/Contact'
import About from './pages/About'
import Cart from './pages/Cart'
import MainLayout from './layouts/MainLayout'

function App() {

  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />}/>
          <Route path="/Books" element={<Books />}/>
          <Route path="/Cart" element={<Cart />}/>
          <Route path="/Contact" element={<Contact />}/>
          <Route path="/About" element={<About />}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
