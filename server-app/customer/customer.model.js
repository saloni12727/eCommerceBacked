var mongoose = require('mongoose');
const Schema = mongoose.Schema;
var Customer=new Schema({
    cid:{type:Number},
    cuserid:{type:String},
    cuserpass:{type:String},
    cname:{type:String},
    cstid:{type:Number},
    cctid:{type:Number},
    caddress:{type:String},
    ccontact:{type:Number},
    cemail:{type:String},
    cpicname:{type:String}
},
{
    collection:'Customer'
}
);
module.exports=mongoose.model('Customer',Customer);
