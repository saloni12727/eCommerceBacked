var express=require('express');
var mongoose=require('mongoose')
const Schema=mongoose.Schema
var Product=new Schema({
    pid:{type:Number},
    pname:{type:String},
    pcatgid:{type:Number},
    pprice:{type:Number},
    oprice:{type:Number},
    status:{type:String},
    pdesc:{type:String},
    ppicname:{type:String},
    paddby:{type:String},
    pstatus:{type:String}
},
{
    collection:'Product'
}
);
module.exports=mongoose.model('Product',Product);