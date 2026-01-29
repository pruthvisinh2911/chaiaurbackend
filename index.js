require("dotenv").config()

const express =  require("express");
const app = express()

app.get("/",(req,res)=>{
    res.send("hello world")
})

app.get("/twitter",(req,res)=>{
    res.send("prithvisinh2911")
})

app.get("/login",(req,res)=>{
    res.send("please login at the chai and code")
})

app.get("/youtube",(req,res)=>{
    res.send("chai aur code")
})

app.listen(process.env.port,()=>{
    console.log(`the exmaple app listening on port ${port}`)
})