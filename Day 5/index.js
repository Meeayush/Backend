const express = require("express");
const main =require("./database");
const user=require("./Schema");
// const electricProducts=require("./electric_appliance");

const app=express();
app.use(express.json());

main()
    .then(()=>{
        console.log("connected to database");
        app.listen(3000,()=>{
            console.log("Listening at port 3000");
        })
    })
    .catch((err)=>console.log(err));

app.post("/info",async (req,res)=>{
    await user.create(req.body);
    res.send("user added successfully");
})

app.get("/info",async(req,res)=>{
    const ans=await user.find({});

    res.send(ans);
})

































// app.get("/message",(req,res)=>{
//     res.send("Hello I am ayush khandelwal");
// })

// app.get("/appliance",(req,res)=>{
//     res.send(electricProducts);
// })

// app.get("/item/:id",(req,res)=>{
//     const id=parseInt(req.params.id);
//     const product=electricProducts.find((appliance)=>appliance.serialNo===id);
//     if(product){
//     res.send(product);
//     }
//     res.send("item not present");
// })

// app.post("/item",(req,res)=>{
//     const serialNo=req.body.serialNo;

//     const product=electricProducts.find((box)=>{
//         return box.serialNo===serialNo;
//     })

//     if(product){
//         res.send("item already exists");
//     }

//     electricProducts.push(req.body);
//     res.send(`item ${req.body.name} is successfully added to list`)
     
// })

// app.patch("/update",(req,res)=>{
//     const id=parseInt(req.query.serialNo);

//     const product=electricProducts.find((item)=>item.serialNo===id);

//     if(product){
//          if(req.query.name){
//         product.name=req.query.name;
//     }

//     if(req.query.price){
//         product.price=req.query.price;
//     }

//     res.send("item updated successfully");

//     }

//     res.send(`item with serialNo ${id} not found`);

// })

// app.listen(3000,()=>{
//     console.log("listening at port number 3000");
// })