var express = require("express");
var mongoose=require("mongoose");
const Schema=mongoose.Schema;
var Productcatg=new Schema({
    pcatgid:{type:Number},
    pcatgname:{type:String},
    status:{type:String}
},
{
    collection:"Productcatg"
}
);
module.exports=mongoose.model("Productcatg",Productcatg);