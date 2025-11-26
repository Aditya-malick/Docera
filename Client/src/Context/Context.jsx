import { createContext, useState } from "react";
import axios from "axios";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  const delayPara = (index,nextword) => {
    setTimeout(function(){
        setResultData(prev=>prev+nextword)
    },75*index)
  }

  const newChat = () => {
    setLoading(false)
    setShowResult(false)
  }

  const onSent = async (prompt) => {
    console.log(prompt)
    setResultData("")
    setLoading(true)
    setShowResult(true)
    setPrevPrompts(prev=>[...prev,input])
    const responce = await axios.post("http://localhost:4000/api/chat",{
        question:  input
    })
     
    
    const answer = responce.data
    console.log("answer from ai --- ",answer)
    setRecentPrompt(input)
    let responceArray = answer.split("**");
    let newResponce="";
    for(let i=0 ; i< responceArray.length; i++){
        if(i === 0 || i%2 !== 1){
            newResponce += responceArray[i];
        }else{
            newResponce += "<b>"+responceArray[i]+"</b>;"
        }
    }
    let newResponce2 = newResponce.split("*").join("</br>")
    let newResponce3 = newResponce2.split("###").join("</br>")
    let newResponcArray = newResponce3.split(" ")
    for(let i=0; i<newResponcArray.length; i++){
        {
            const nextword = newResponcArray[i];
            delayPara(i,nextword+" ")
        }
    }
    setLoading(false)
    setInput("")

  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat
  };

  return (
    <Context.Provider value={contextValue}>
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;   // ⭐ REQUIRED
