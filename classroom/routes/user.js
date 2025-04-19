
const express = require("express");
const router = express.Router();



// index -user
router.get("/" , (req,res) =>{
    res.send("GET for users");

});
router.get("/:id" , (req,res) =>{
    res.send("GET for users ID");

});
//post -users
router.post("/" , (req,res) =>{
    res.send("POST for users");

});
//delete -users
router.post("/:id" , (req,res) =>{
    res.send("DELETE for users");

});
module.exports = router;