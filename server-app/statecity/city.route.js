const express =require('express');
const cityRoute=express.Router();
let City=require('./city.model');


//save
cityRoute.route('/save').post((req,res)=>{
  var city= new City(req.body);
  city.save().then(city=>{
    res.send("data saved");
    res.end();
  }).catch(err=>{
    res.send(err);
    res.end();
  })  
})

//show

cityRoute.route('/show').get((req,res)=>{
    City.find().sort({"ctid":1}).then(city=>{
        res.send(city);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    });
});

//show all cities

cityRoute.route('/showcity/:stdid').get((req,res)=>{
  console.log("helo");
  City.find({"stdid":req.params.stdid}).then((city)=>{
    res.send(city);
    res.end();
  }).catch(err=>{
    res.send(err);
    res.end();
  });
});

cityRoute.route('/showcitybystate/:stdid').get((req,res)=>{
  City.find({"stdid":req.params.stdid}).then((city)=>{
      res.send(city);
      res.end();
  }).catch(err=>{
      res.send(err);
      res.end();
  });
});
module.exports=cityRoute;