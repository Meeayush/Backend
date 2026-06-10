const express = require("express");
const students = require("./Student_grade");

const app = express();

const authentication= (req,res,next)=>{
    const password=req.query.pass;
    if(password==="@Ayush123"){
        next();
    }
    else{
        res.send("unauthorized request");
    }
}


app.get("/login", authentication,(req,res)=>{
    res.send("user login successfully");
})

app.get("/userInfo",authentication,(req,res)=>{
    res.send(students);
})

app.listen(3000, ()=>{
    console.log("server listening at port number 3000");
})