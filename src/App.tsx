import './App.css'
import Layout from './layout/Layout'
import Homepage from './pages/Homepage'
import Shirts from './pages/Shirts'
import { Routes, Route } from 'react-router-dom'
import Jeans from './pages/Jeans'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Homepage />} />
        <Route path='shirts' element={<Shirts />} />
        <Route path='jeans' element={<Jeans /> } />
      </Route>
    </Routes>
  )
}

export default App
