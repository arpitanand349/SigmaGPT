import "dotenv/config"

const getGroqAIResponse = async (messages)=>{
    const options={
        method:"POST",
        headers:{
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.apiKey}`
        },
        body:JSON.stringify({
            model : "llama-3.3-70b-versatile",
            messages : messages,
        })
    };

    try{
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions",options)
        const data = await response.json();
        return data.choices[0].message.content || "No response from AI";

    }catch(e){
        console.log(e);
        return "Something Went Wrong. Try again.";
    }
}


export default getGroqAIResponse;