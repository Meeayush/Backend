const express = require("express");
const students = require("./Student_grade");

const app =express();  // it means creating a server;

app.use(express.json());  // this is parser which converts json to javascript;

app.get("/studentDetails",(req,res)=>{  //getting the details of all the students;
    res.send(students);
})

app.get("/studentDetails/:rollNo",(req,res)=>{  // this is to get the details of a specific user;
    const rollNo=parseInt(req.params.rollNo);
    const student = students.find((child)=>{
        return child.rollNo===rollNo;
    })
    if(student){
        res.send(student);
    }
})

app.post("/studentMarkFeed",(req,res)=>{  // to store the frontend created data to backend(database);
    const student = req.body;
    students.push(student);
    res.send(`details of student ${student.name} is added successfully `);
})

app.patch("/studentupdate",(req,res)=>{
    const rollNo= parseInt(req.query.rollNo);
    const student = students.find((child)=>child.rollNo===rollNo);

    if(student){
        student.marks=parseInt(req.query.marks);
        student.age=parseInt(req.query.age);
         res.send(`Changes applied successfully on the ${student.name}`);
    }

   
})

app.listen(3000,()=>{    // to start the server we use listen function;
    console.log("currently at port number 3000");
})

