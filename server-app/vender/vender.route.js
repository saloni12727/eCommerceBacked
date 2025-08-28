const express= require('express');
const venderRoute=express.Router();
let  Vender = require('./vender.model');

//register vender
venderRoute.route('/register').post((req,res)=>{
    var vender =new Vender(req.body);
    vender.save().then(vender=>{
        res.send("data saved");
        res.end();
    }).catch((err)=>{
        res.send(err);
        res.end();
    });
});

//login
venderRoute.route('/login').post((req,res)=>{
    var vender = new Vender(req.body);
    Vender.findOne({$and:[{"vuserid":vender.vuserid},{"vuserpass":vender.vuserpass}]}).then(vender=>{
        res.send(vender);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    })
})

//show
venderRoute.route('/show').get((req,res)=>{
    Vender.find().then(vender=>{
        res.send(vender);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    });
});

//check user vender id
venderRoute.route('/checkvuserid/:vuserid').get((req,res)=>{
    Vender.findOne({'vuserid':req.params.vuserid}).then(vender=>{
        res.send(vender);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    });
});

//get vender details by id
venderRoute.route('/venderdetails/:vid').get((req,res)=>{
    Vender.findOne({"vid":req.params.vid}).then(vender=>{
        res.send(vender);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    })
})

//edit customer profile
venderRoute.route('/edit').put((req,res)=>{
    var vender=new Vender(req.body);
    Vender.updateOne({"vid":vender.cid},{$set:{"vuserpass":vender.vuserpass,"vname":vender.vname,"vstid":vender.vstid,"vctid":vender.vctid,"vaddress":vender.vaddress,"vcontact":vender.vcontact,"vemail":vender.vemail}}).then((vender)=>{
        if(vender.modifiedCount>0)
            {
                res.send("data update");
                res.end();
            }
            else
            {
                res.send("Data Not Modified");
                res.end();
            }
    }).catch((err)=>{
        res.send(err);
        res.end()
    })
})
module.exports=venderRoute;