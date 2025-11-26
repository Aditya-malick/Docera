import React, { useContext } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { Context } from "../../Context/Context";

const Main = () => {
    const {
        prevPrompts,
        onSent,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput,
    } = useContext(Context);

    console.log(resultData)

    return (
        <div className="main">
            <div className="nav">
                <p>MedHelp</p>
                <img src={assets.user_icon} alt="user icon" />
            </div>

            <div className="main-container">

                {
                    !showResult ?
                        <div>
                            <div className="greet">
                                <span>Hello, Aditya.</span>
                                <p>How can I help you today?</p>
                            </div>
                            <div className="cards">
                                <div className="card">
                                    <p>What could be your daily diet?</p>
                                    <img src={assets.compass_icon} alt="" />
                                </div>

                                <div className="card">
                                    <p>Nutrients that you need...</p>
                                    <img src={assets.bulb_icon} alt="" />
                                </div>

                                <div className="card">
                                    <p>Are you suffering from anything??</p>
                                    <img src={assets.message_icon} alt="" />
                                </div>

                                <div className="card">
                                    <p>Improve your health with me...</p>
                                    <img src={assets.code_icon} alt="" />
                                </div>
                            </div>
                        </div>
                        :
                        <div className="result">
                            <div className="result-title">
                                <img src={assets.user_icon} alt="" />
                                <p>{recentPrompt}</p>
                            </div>

                            <div className="result-data">
                                <img src={assets.gemini_icon} alt="" />
                                {loading?
                                    <div className="loader">
                                        <hr />
                                        <hr />
                                        <hr />
                                    </div>
                                    :<p
                                    dangerouslySetInnerHTML={{ __html: resultData }}
                                ></p>
                                }
                                
                            </div>
                        </div>
                }
                <div className="main-bottom">
                    <div className="search-box">
                        <input
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            type="text"
                            placeholder="Enter a prompt here"
                        />

                        <img src={assets.gallery_icon} alt="" />
                        <img src={assets.mic_icon} alt="" />
                        <img src={assets.send_icon} alt="" onClick={onSent} />
                    </div>

                    <p className="bottom-info">
                        MedHelp may display inaccurate info, so double-check its results.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Main;
