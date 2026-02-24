
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req,res)=>{
    const userMessage = req.body.message;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            "Authorization":`Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model:"gpt-4o-mini",
            messages:[{role:"user", content:userMessage}]
        })
    });

    const data = await response.json();
    res.json({reply: data.choices?.[0]?.message?.content || "Error IA"});
});

app.listen(5000, ()=>console.log("Servidor corriendo en puerto 5000"));
