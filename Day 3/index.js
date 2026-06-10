const express = require("express");
const bookstore =require("./bookStore");

const app=express(); // creating the server;

app.use(express.json());  // parsing coverting json to javascript;

app.get("/allbooks",(req,res)=>{   // sending the data of all the books;
    res.send(bookstore);
});

app.get("/book/:id",(req,res)=>{  // to get the data by particular id;
    const id=parseInt(req.params.id);
    const book=bookstore.find((oneBook)=>oneBook.bookId===id);
    if(book){
        res.send(book);
    }
    else{
        res.send("invalid id details");
    }
})

app.post("/add/:pass",(req,res)=>{  // to add the book but after admin password verification;
    const password=req.params.pass;
    if(password!="@Ayush123"){
        res.send("Invalid credentials");
    }
    else{
        const book=bookstore.find((onebook)=>onebook.bookId===req.body.id);
        if(book){
             res.send("book with this Id already exists");
        }
        else{
            bookstore.push(req.body);
            res.send("book added successfully");
        }
    }
})

app.patch("/update/:pass",(req,res)=>{    // to update the information inside the book;
    const pass=req.params.pass;
    if(pass==="@Ayush123"){
        const id = parseInt(req.query.id);
        const book=bookstore.find((onebook)=>onebook.bookId===id);
        if(book){
            if(req.query.author){
                book.author=req.query.author;
            }
            if(req.query.price){
                book.price=req.query.price;
            }
            if(req.query.bookName){
                book.bookName=req.query.bookName;
            }
            res.send("book updated successfully");
        }
        else{
            res.send("invalid id of the book");
        }
    }
    else{
        res.send("invalid password");
    }
})

app.listen(3000,()=>{    // starting the server at port 3000;
    console.log("server listening at port number 3000");
})


