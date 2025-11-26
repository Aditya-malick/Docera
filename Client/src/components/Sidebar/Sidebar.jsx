import React, { useContext, useState } from 'react'
import "./Sidebar.css"
import { assets } from "../../assets/assets"
import { Link } from 'react-router-dom'
import { Context } from '../../Context/Context'
const Sidebar = () => {

    const {
        prevPrompts,
        onSent,
        setRecentPrompt,
        newChat
    } = useContext(Context);
    const [extended, setExtended] = useState(false)

    const loadPrompt = async (prompt) => {
        setRecentPrompt(prompt)
        await onSent(prompt)
    }

    return (
        <div className='sidebar'>
            <div className="top">
                <img onClick={() => setExtended(prev => !prev)} className='menu' src={assets.menu_icon} alt="" />
                <div className="new-chat">
                    <img src={assets.plus_icon} alt="" />
                    {extended ? <Link to="/analysis">Analyze Diet</Link> : null}
                </div>
                <div className="new-chat">
                    <img src={assets.plus_icon} alt="" />
                    {extended ? <Link to="/analysis">Analyze Diet</Link> : null}
                    {extended ? <div onClick={() => { newChat() }}>Analyze Diet</div> : null}
                </div>
                {extended ?
                    <div className="recent">
                        <p className="recent-title">Recent</p>
                        {
                            prevPrompts.map((item, index) => {
                                return (
                                    <div onClick={() => {
                                        loadPrompt(item)
                                    }} key={index} className="recent-entry">
                                        <img src={assets.message_icon} alt="" />
                                        <p>{item.slice(0, 18)}...</p>
                                    </div>
                                )
                            })
                        }
                    </div>
                    : null}
            </div>
            <div className="bottom">
                <div className="bottom-item recent-entry">
                    <img src={assets.question_icon} alt="" />
                    {extended ? <p>Help</p> : null}
                </div>
                <div className="bottom-item recent-entry">
                    <img src={assets.history_icon} alt="" />
                    {extended ? <p>Activity</p> : null}
                </div>
                <div className="bottom-item recent-entry">
                    <img src={assets.setting_icon} alt="" />
                    {extended ? <p>Settings</p> : null}
                </div>
            </div>

        </div>

    )
}

export default Sidebar