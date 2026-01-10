import { useNavigate } from 'react-router-dom'
import welcomeImage from '../assets/images/Welcome.jpeg'
import './Welcome.css'

function Welcome() {
    const navigate = useNavigate()

    return (
        <div className="welcome-bg" style={{ backgroundImage: `url(${welcomeImage})` }}>
            <button className="next-btn" onClick={() => navigate('/login')}>
                NEXT ➜
            </button>
        </div>
    )
}

export default Welcome

