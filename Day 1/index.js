const express = require("express");
const student_details = require("./students");

const app = express();  //creating the server;

app.use(express.json());

app.get("/student/:roll_no",(req,res)=>{
    const roll_no = parseInt(req.params.roll_no);

    const student = student_details.find((ward)=>ward.rollNo===roll_no);

    if(student){
        res.send(student);
    }
})

app.get("/student",(req,res)=>{
    res.send(student_details);
})

app.post("/student",(req,res)=>{
    const ward = req.body;
    student_details.push(ward);
    res.send("user added successfully");
})

app.listen(3000,()=>{
    console.log("listening at port number 3000");
})