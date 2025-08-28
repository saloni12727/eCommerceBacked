var mongoose = require ("mongoose");
const Schema = mongoose.Schema;
var State = new Schema({
    stdid:{type:Number},
    stname:{type:String}
},
{
    collection:'State'
}
);
module.exports=mongoose.model('State',State);