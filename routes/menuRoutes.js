const express = require('express');
const router = express.Router();
const MenuItem = require('../Models/MenuItems')

router.get('/',async(req,res)=>
{
    try
    {
        const data = await MenuItem.find();
        console.log("data fetched");
        res.status(200).json(data);
    }catch(err)
    {
        console.log("error in updating data",err);
        res.status(500).json({error:"Internal Server Error"});
    }
});

router.post('/',async(req,res)=>
{
    try
    {
        const data = req.body;
        const newItem = new MenuItem(data);
        const response = await newItem.save();
        console.log("data saved");
        res.status(200).json(response);
    }catch(err)
    {
        console.log("error in saving data",err);
        res.status(500).json("internal server error");
    }
});

router.delete("/:id",async(req,res)=>
{
    try
    {
        const id = req.params.id;
        const result = await MenuItem.findByIdAndDelete(id);
        if(!result)
        {
            return res.status(404).json({error:"Item not found"});
        }
    }catch(err)
    {
        console.log("error in deleting item",err);
        res.status(500).json({error:"Internal server error"});
    }
});

router.put('/:id',async(req,res)=>
{
    try
    {
        const id = req.params.id;
        const data = req.body;
        const response = await MenuItem.findOneAndUpdate(id,data,{
            new:true,
            runValidators:true
        });
        if(!response)
        {
            return res.status(404).json({error:"data not found"});
        }
        console.log("data updated successfully")
        res.status(200).json("data updated successfully");
    }catch(err)
    {
        console.log("error in updating items",err);
        res.status(500).json("internal server eror");
    }
})

module.exports = router;