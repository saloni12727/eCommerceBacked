const express = require("express");
const billRoute = express.Router();
let Bill = require("./bill.model");

//save bill

billRoute.route("/billsave").post((req, res) => {
  let bill = new Bill(req.body);
  console.log("bill date " + req.body.billdate);
  console.log(bill);
  bill.save().then(bill => {
      res.status(200).json({ 'bill': "bill aded successfully" });
    })
    .catch((err) => {
      res.status(400).send("unable to save database ");
    });
});

//show all bill by customer id

billRoute.route('/billshow/:cid').get((req,res)=>{
    Bill.find({"cid":req.params.cid}).then(bill=>{
        res.send(bill);
        res.end();
    }).catch(err=>{
        res.status(400).send("Data can not find something went wrong");
        res.end();
    });
});

//get id of last Enterd bill to generate ID for next bill

billRoute.route('/getbillid').get((req,res)=>{
    Bill.find().sort({"billid":-1}).limit(1).then(bill=>{
        console.log(bill);
        res.send(bill);
        res.end();
    }).catch(err=>{
        res.status(400).send("Data not Found Somthing Went wrong");
    });
});

billRoute.route('/billshowbillids/:cid').get((req,res)=>{
    Bill.distinct("billid",{"cid":req.params.cid}).then(bill=>{
        res.send(bill);
        res.end();
    }).catch(err=>{
        res.status(400).send("Data not found Somthing went wrong");
    });
});

//get bill detail by billid
billRoute.route('/showbillbyid/:billid').get((req,res)=>{
    Bill.find({"billid":req.params.billid}).then(bill=>{
        res.send(bill);
        res.end();
    }).catch((err)=>{
        res.status(400).send("data not found went wrong");
        res.end();
    });
})

module.exports=billRoute;