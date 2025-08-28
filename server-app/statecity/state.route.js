const express=require("express");
const stateRoute=express.Router();
let State=require('./state.model');
 
//save
stateRoute.route("/save").post((req,res)=>{
    var state=new State(req.body);
    state.save().then(state=>{
        res.send("data saved");
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    });
});

//show
// stateRoute.route("/show").get((req,res)=>{
//     State.find().sort({"stdid":1}).then(state=>{
//         res.send(state);
//         res.end();
//     }).catch(err=>{
//         res.send(err);
//         res.end();
//     })
// });

stateRoute.route('/show').get((req,res)=>{
    State.find().sort({"stdid":1}).then(state=>{
        res.send(state);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    });
});

stateRoute.route('/showcitybystate/:stdid').get((req,res)=>{
    console.log("helo");
    State.find({"stdid":req.params.stdid}).then((state)=>{
      res.send(state);
      res.end();
    }).catch(err=>{
      res.send(err);
      res.end();

    })
  })

module.exports=stateRoute;