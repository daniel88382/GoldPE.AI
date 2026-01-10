import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import loginImage from '../assets/images/login.jpeg'
import { sendOtp } from '../services/api'
import './Login.css'

function Login() {
    const navigate = useNavigate()
    const [name, setName] = useState('')
    const [mobile, setMobile] = useState('')
    const [otp, setOtp] = useState('')

    const handleSendOtp = async () => {
        try {
            const result = await sendOtp(mobile)
            if (result.success) {
                alert('OTP Sent Successfully!')
            } else {
                alert('Failed: ' + result.error)
            }
        } catch (error) {
            alert('Request Error: ' + error.message)
        }
    }

    return (
        <div className="login-bg" style={{ backgroundImage: `url(${loginImage})` }}>
            <input
                id="nameBox"
                className="input-box"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                id="mobileBox"
                className="input-box"
                placeholder="Enter Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                type="tel"
            />
            <input
                id="otpBox"
                className="input-box"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                type="text"
            />

            <button className="send-btn" onClick={handleSendOtp}>
                SEND OTP
            </button>

            <button className="btn exit-btn" onClick={() => navigate('/welcome')}>
                EXIT
            </button>
            <button className="btn back-btn" onClick={() => navigate('/welcome')}>
                BACK
            </button>
            <button className="btn next-btn" onClick={() => navigate('/control')}>
                NEXT ➜
            </button>
        </div>
    )
}

export default Login

