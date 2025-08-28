var express=require('express');
var mongoose = require('mongoose');
const Schema = mongoose.Schema

var City=new Schema({
    ctid:{type:Number},
    ctname:{type:String},
    stdid:{type:Number}
},
{
    collection:'City'
}
);
module.exports=mongoose.model('City',City);