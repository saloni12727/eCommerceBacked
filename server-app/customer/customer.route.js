const express = require('express');
const customerRoute=express.Router();
let Customer = require('./customer.model');
var multer = require('multer');

//register customer
customerRoute.route('/register').post((req,res)=>{
    var customer =new Customer(req.body);
    customer.save().then(customer=>{
        res.send("Registration done");
        res.end();
    }).catch((err)=>{
        res.send(err);
        res.end();
    });
});

//login
customerRoute.route('/login').post((req,res)=>{
    var customer = new Customer(req.body);
    Customer.findOne({$and:[{"cuserid":customer.cuserid},{"cuserpass":customer.cuserpass}]}).then(customer=>{
        res.send(customer);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    })
})

//show
customerRoute.route('/show').get((req,res)=>{
    Customer.find().then(customer=>{
        res.send(customer);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    });
});

//check user customer  id
customerRoute.route('/checkcuserid/:cuserid').get((req,res)=>{
    Customer.findOne({'cuserid':req.params.cuserid}).then(customer=>{
        res.send(customer);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    });
});

//save customer image
const st = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'./customer/customerimage')
    },
    filename:(req,file,cb)=>{
        cb(null,file.originalname)
    },
 })

 const upload = multer({storage:st});
 customerRoute.route('/uploadstudentimage').post(upload.single('file'),(req,res)=>{
    
    res.send("photo upload");
    res.end();
 });

//get customer image
 customerRoute.route('/getimage/:cpicname').get((req,res)=>{
    res.sendFile("D:/MyProject/backend/server-app/customer/customerimage/"+req.params.cpicname)
 });
// "D:/Project/Backend/server-app/customer/customerimage/

//get customer details by cid
//Check user customer id
customerRoute.route('/customerdetails/:cid').get((req,res)=>{
    Customer.findOne({"cid":req.params.cid}).then(customer=>{
        res.send(customer);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    })
})

//edit customer profile
customerRoute.route('/edit').put((req,res)=>{
    var customer = new Customer(req.body);
    Customer.updateOne({"cid":customer.cid},{$set:{"cuserpass":customer.cuserpass,"cname":customer.cname,"cstid":customer.cstid,"cctid":customer.cctid,"caddress":customer.caddress,"ccontact":customer.ccontact,"cemail":customer.cemail,"cpicname":customer.cpicname}}).then((customer)=>{
        if(customer.modifiedCount>0)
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

module.exports=customerRoute;



