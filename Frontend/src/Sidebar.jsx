import { useContext, useEffect } from "react"
import "./Sidebar.css"
import { MyContext } from "./MyContext"
import { v1 as uuidv1 } from "uuid"



const Sidebar = () => {

  const {allThreads, setAllThreads,currThreadId,setcurrThreadId,newChat, setNewChat,setPrompt,reply,setReply,prevChats,setPrevChats}=useContext(MyContext);

  const getAllThreads = async ()=>{
    try{
      const response = await fetch("http://localhost:8080/api/thread")
      const res=await response.json();
      // console.log(res);
      const filteredData = res.map(thread=>({threadID:thread.threadID,title:thread.title}))
      // console.log(filteredData);
      setAllThreads(filteredData)
      
    }
    catch(e){
      console.log(e);
      
    }
  }

  useEffect(()=>{
    getAllThreads();
  },[allThreads])


  const createNewChat = ()=>{
    setNewChat(true)
    setPrompt("")
    setReply(null)
    setcurrThreadId(uuidv1())
    setPrevChats([])
  }

  const changeThread = async(newThreadId)=>{
      setcurrThreadId(newThreadId)
      try{
        // console.log(newThreadId);
          const response=await fetch(`http://localhost:8080/api/thread/${newThreadId}`);
          const responseToJson=await response.json()
          // console.log(responseToJson);
          setPrevChats(responseToJson);
          setNewChat(false)
          setReply(null)
      }catch(e){
        console.log(e);
      }
  }

  const deleteThread = async(threadID)=>{
    try{
      const response= await fetch(`http://localhost:8080/api/thread/${threadID}`,{method:"DELETE"});
      const res=await response.json();
      console.log(res);
      
      // 
      setAllThreads(prev =>prev.filter(thread=>thread.threadID !== threadID));

      if(threadID===currThreadId){
        createNewChat()
      }

    }
    catch(e){
      console.log(e);
    }
  }

  return (
   <section className="sidebar">

      <button onClick={createNewChat}>
        <img src="https://github.com/apna-college/SigmaGPT/blob/main/Frontend/src/assets/blacklogo.png?raw=true" alt="GPT LOGO" className="logo" />
        <span><i className="fa-regular fa-pen-to-square"></i></span>
      </button>

      <ul className="history">
        {
          allThreads?.map((thread,idx)=>(
            <li key={idx} onClick={()=>{
              changeThread(thread.threadID)
            }}
            className={ thread.threadID ===currThreadId?"highlighted":" "}
            >
              
              {thread.title}
              <i class="fa-solid fa-trash"
              onClick={(e)=>{
                e.stopPropagation();
                deleteThread(thread.threadID)
              }}></i>
            </li>
          ))
        }
      </ul>

      <div className="sign">
        <p>By Arpit &hearts;</p>
      </div>

   </section>
  )
}

export default Sidebar