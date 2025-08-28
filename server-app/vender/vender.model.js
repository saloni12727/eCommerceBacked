var mongoose=require('mongoose');
const Schema=mongoose.Schema;
var Vender = new Schema({
    vid:{type:String},
    vuserid:{type:String},
    vuserpass:{type:String},
    vname:{type:String},
    vstid:{type:Number},
    vctid:{type:Number},
    vaddress:{type:String},
    vcontact:{type:Number},
    vemail:{type:String}
},
{
    collection:'Vender'
}
);
module.exports=mongoose.model('Vender',Vender);