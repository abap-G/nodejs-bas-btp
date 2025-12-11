import express from "express";
var app =express();
var DEFAULTPORT = 3003
var port = process.env.PORT || DEFAULTPORT;

app.get('/', function(req,res ){ 
    res.send("hello gao!");
 });
 app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});