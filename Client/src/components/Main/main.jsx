import React from 'react'
import "./Main.css"
import { assets } from '../../assets/assets'
import { href, Link } from 'react-router-dom'

const main = () => {
    return (
        <div class="main">
            <div class="nav">
                <p>MedHelp</p>
                <img src="assets/user_icon" alt="" />
            </div>
            <div class="main-container">
                <div class="greet">
                    <span>Hello, Aditya.</span>
                    <p>How can I help you today?</p>
                </div>

                <div className="cards">
                    <div className="card">
                        <p>What Could be your daily diet !!...</p>
                        <img src={assets.compass_icon} alt="" />
                    </div>
                    <div className="card">
                        <p>Nutrients that you need...</p>
                        <img src={assets.bulb_icon} alt="" />
                    </div>
                    <div className="card">
                        <p>Are Suffering from any thing ?? ....</p>
                        <img src={assets.message_icon} alt="" />
                    </div>
                    <div className="card">
                        <p>Improve Your helth with me....</p>
                        <img src={assets.code_icon} alt="" />
                    </div>
                </div>
                <div class="main-bottom">
                    <div className="search-box">
                        <Link to="/analysis">
                            <h1>Get Started</h1>
                        </Link>
                    </div>
                    <p class="bottom-info">
                        Gemini may display inaccurate info, including about people, so double-check its re
                    </p>

                </div>
            </div>
        </div>
    )
}

export default main