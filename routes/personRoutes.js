const express = require('express');
const router = express.Router();
const Person = require('../Models/Person'); 

router.post('/',async(req,res)=>
{
    try
    {
        const data = req.body;
        const newPerson = new Person(data);
        const result = await newPerson.save();
        console.log("data saved");
        res.status(200).json(result);
    }catch(err)
    {
        console.log("error in saving data",err);
        res.status(500).json({error:"internal server error"});
    }
});

router.get('/',async(req,res)=>
{
    try{
        const result = await Person.find();
        console.log("data fetched");
        res.status(200).json(result);
    }catch(err)
    {
        console.log("error in fetching data",err);
        res.status(500).json({error:"internal server error"})
    }
});

router.get('/:worktype',async(req,res)=>
{
    try
    {
        const worktype = req.params.worktype;
        if(worktype=='chef' || worktype=='manager' || worktype=='waiter')
        {
            const response = await Person.find({work:worktype});
            console.log('response fetched');
            res.status(200).json(response);
        }else
        {
            res.status(404).json({error:"invalid work type"});
        }
    }catch(err)
    {
        console.log("error in fetching person detail acc to work type",err);
        res.status(500).json({error:"Interval server error"});
    }
})

router.delete('/:id',async(req,res)=>
{
    try
    {
        const id = req.params.id;
        const result = await Person.findByIdAndDelete(id);
        {
            if(!result){
                return res.status(404).json({error:"Person not found"});
            }
            console.log("data deleted");
            res.status(200).json({error:"data deleted successfully"});
        }

    }catch(err)
    {
        console.log("error in updating data",err);
        res.status(500).json({error:"internal server error"})
    }
})

router.put("/:id",async(req,res)=>
{
    try
    {
        const id = req.params.id;
        const data = req.body;
        const response = await Person.findByIdAndUpdate(id,data,{
            new:true,
            runValidators:true,
        })

        if(!response)
        {
            return res.status(500),json({error:"Person not found"});
        }
        console.log("data updates");
        res.status(200).json(response);
    }catch(err)
    {
        console.log("error in updating data",err);
        res.status(500).json({error:"Internal Server Error"});
    }
});

module.exports = router;

