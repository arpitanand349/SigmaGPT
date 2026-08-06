import express from "express";
import Thread from "../models/Thread.js"
import getGroqAIResponse from "../utils/groqAI.js"


const router = express.Router();

// to get all threads(chat titles)
router.get("/thread", async(req,res)=>{
    try{
        // finding all the threads in dec order of updated time
        const threads=await Thread.find({}).sort({updatedAt:-1});
        res.json(threads);
    }catch(e){
        res.status(500).json({error:"Failed to get Threads..."})
    }
})

// to get a particular thread(chat)
router.get("/thread/:threadID",async (req,res)=>{
    // get id from req
    const {threadID} = req.params;
    // get that chat
    try{
        const thread = await Thread.findOne({threadID});

        if(!thread){
          return res.status(404).json({error:"Thread not found"})
        }
        res.json(thread.messages);

    }catch(e){
        console.log(e);
        res.status(500).json({error:"Failed to get the chat"})
    }
})

// to delete a particular thread
router.delete("/thread/:threadID",async (req,res)=>{
    // extract thread id
    const {threadID}=req.params;
    try{
        const deletedThread = await Thread.findOneAndDelete({threadID});

        if(!deletedThread){
           return res.status(404).json({error:"Thread not found"})
        }

        res.status(200).json({success:"Thread Deleted"})
    }catch(e){
        console.log(e);
        res.status(500).json({error:"Failed to delete the chat"})      
    }
})


// new chat or message
router.post("/chat",async(req,res)=>{
    //extract thread id and its message 
    const {threadID,message} = req.body;

    // check
    if(!threadID || !message){
        return res.status(400).json({error:"missing required fields"});
    }

    try{
        let thread  = await Thread.findOne({threadID});

        // if there is no such thread
        if(!thread){
            // create a new one
            thread= new Thread({
                threadID,
                title:message,
                messages:[{role:"user",content:message}],
                updatedAt: new Date()
            })
        }
        // if thread is there
        else{
          thread.messages.push({role:"user",content:message});
        }

        // send the message to api ai and get its reply
        const lastMessages = thread.messages.slice(-10);
        const assistantReply = await getGroqAIResponse(lastMessages) ||  "Something went wrong. Please try again.";
        // now push that into the thread message and also update the time of this chat
        thread.messages.push({role:"assistant",content:assistantReply});
        thread.updatedAt = new Date();

        await thread.save();
        res.json({reply:assistantReply});
    }catch(e){
        console.log(e);
        res.status(500).json({error:"something went wrong..."})
    }

})


export default router   