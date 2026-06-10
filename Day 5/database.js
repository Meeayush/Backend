const mongoose =require("mongoose");

 async function main(){
    await mongoose.connect("mongodb+srv://Meayush:%40Ayush9614@ayushcluster.u7bz3mo.mongodb.net/Students");
}

module.exports =main;