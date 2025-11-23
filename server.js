const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors")

const app=express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/nodecrud")
.then(()=> console.log("Mongodb Connected"))
.catch(err=> console.log(err));

app.use("/api/items",require("./itemroutes"))
app.listen(5000,()=> console.log("Server running on port 5000"));
