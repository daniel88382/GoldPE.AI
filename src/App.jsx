import { Routes, Route, Navigate } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Login from './pages/Login'
import Control from './pages/Control'
import PlaceJewellery from './pages/PlaceJewellery'

function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/welcome" replace />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/control" element={<Control />} />
            <Route path="/place-jewellery" element={<PlaceJewellery />} />
        </Routes>
    )
}

export default App

