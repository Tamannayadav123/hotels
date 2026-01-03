const express = require('express');
const app = express();
const db = require('./db.js');
require('dotenv').config();

const parser = require('body-parser');
app.use(parser.json());

const personRoutes = require('./routes/personRoutes.js');
const menuRoutes = require('./routes/menuRoutes.js');

app.use('/person',personRoutes);
app.use('/menu',menuRoutes);

app.get('/',(req,res)=>
{
    console.log("get method endpoint");
    res.send("hii welcom to our project");
})

const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>
{
    console.log("server is listening at 3000")
});