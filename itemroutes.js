const express=require("express")
const router=express.Router();
const Item=require("./item");
const item = require("./item");


//create 
router.post("/",async (req,res)=>{
    try{
        const newItem=new item(req.body);
        const saved =await newItem.save();
       
        res.json(saved);
    }
    catch(err){
        res.status(500).json ({error :" Error creating item "})
    }
});


//read

router.get("/",async (req,res)=> {
    try{
        const items=await Item.find();
        res.json(items);
    }
    catch(err){
        res.status(500).json ({ error:"Error Fetching items"})

    }
});
//read:single
router.get("/id",async (req,res)=>{
    try{
        const item=await Item.findById(req.params.id);
        res.json(item);

    }
    catch(err){
        res.status(500).json({error: "Item not found "});
    }
});


//Update 
router.put("/:id ",async (req,res)=>{
    try{
        const updated=await Item.findByIdAndUpdate(
            req.params.id,
            req.body,{
                new:true
            }
        );
        res.json(updated);
    }
    catch(err){
        res.status(500).json ({error:"error while updating "})
    }
});

//delete

router.delete("/:id ",async(req,res)=>{
    try{
        await Item.findOneAndDelete(req.params.id);
        res.json({messgae:"Item Deleted"});

    }
    catch(err){
        res.status(500).json({error:"Error Deleting item"});

    }
});

module.exports=router;


