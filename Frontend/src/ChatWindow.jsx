import { useContext, useEffect, useState } from "react"
import Chat from "./Chat"
import "./ChatWindow.css"
import { MyContext } from "./MyContext"
import {ScaleLoader} from "react-spinners"


const ChatWindow = () => {
  const {prompt,setPrompt,reply,setReply,currThreadId, setcurrThreadId,prevChats, setPrevChats,setNewChat} = useContext(MyContext);
  const [loading, setLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const getReply = async ()=>{
    setLoading(true)
    setNewChat(false)
    // console.log("message-",prompt,"threadid-",currThreadId);
    
    const options = {
      method:"POST",
      headers:{
        "Content-Type" : "application/json" 
      },
      body:JSON.stringify({
        message:prompt,
        threadID:currThreadId
      })
    };
    
    try{
      const response =await fetch("http://localhost:8080/api/chat",options);
      // console.log(response);
      const res=await response.json();
      // console.log(res.reply);
      setReply(res.reply)
      
      
    }catch(e){
      console.log(e);
      
    }
    setLoading(false)
  }

  //append to the PrevChats
  useEffect(() => {
    if(prompt && reply){
        setPrevChats(prevChats=>(
          [...prevChats,
            {
            role:"user",
            content:prompt
            },
            {
              role:"assistant",
              content:reply
            }
          ]
        ))
    }

    setPrompt("");
    
  }, [reply])
  

  const handleProfileClick = ()=>{
    setIsOpen(!isOpen);
  }

  return (
    <div className="chatWindow">
        
      <div className="navbar">
          <span>SigmaGPT <i className="fa-solid fa-angle-down"></i></span>

          <div className="userIconDiv" onClick={handleProfileClick}>
            <span className="userIcon"><i className="fa-solid fa-user"></i></span>
          </div>
      </div>

      {
        isOpen && 
        <div className="dropDown">
          <div className="dropDownItem"><i className="fa-solid fa-cloud-arrow-up"></i> Upgrade Plan</div>
          <div className="dropDownItem"><i className="fa-solid fa-gear"></i> Settings</div>
          <div className="dropDownItem"><i className="fa-solid fa-right-from-bracket"></i> Log out</div>
        </div>
      }

      <Chat/>
     <ScaleLoader color="#fff" loading={loading}></ScaleLoader>

      <div className="chatInput">
          <div className="inputBox">
            <input className="inputBox" 
              placeholder="Ask anything..." 
              value={prompt}
              onChange={(e)=>setPrompt(e.target.value )}
              onKeyDown={(e)=>e.key==="Enter"?getReply():""}
            />
            <div id="submit" onClick={getReply}>
              <i className="fa-solid fa-paper-plane"></i>
            </div>
          </div>
          <p className="info">SigmaGPT can make mistakes. Check important info. See Cookie Preferences.</p>
      </div>

   </div>
  )
}

export default ChatWindow