const express=require("express");
const pcatgRoute=express.Router();
let ProductCatg=require("./productcatg.model");

//save product


pcatgRoute.route("/save").post((req,res)=>{
    var productcatg= new ProductCatg(req.body);
    productcatg.save().then(productcatg=>{
        res.send("data saved");
        res.end();
    });
});


//showall

pcatgRoute.route("/show").get((req,res)=>{
    ProductCatg.find().sort({"pcatgid":1}).then(productcatg=>{
        res.send(productcatg);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    })
})

//search

pcatgRoute.route("/search/:pcatgid").get((req,res)=>{
        ProductCatg.findOne(({"pcatgid":req.params.pcatgid})).then((productcatg)=>{
            res.send(productcatg);
            res.end();
        }).catch(err=>{
            res.send(err);
            res.end();
        });
});

//update

pcatgRoute.route('/update/').put((req,res)=>{
    ProductCatg.updateOne({"pcatgid":req.body.pcatgid},{"pcatgid":req.body.pcatgid,"pcatgname":req.body.pcatgname,"status":req.body.status}).then((productcatg)=>{
        res.send("data update");
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    });
    });

//delete

// pcatgRoute.route("/delete/").delete((req,res)=>{
//     ProductCatg.updateOne({"pcatgid":req.body.pcatgid},{"pcatgid":req.body.pcatgid ,"pcatgname":req.body.pcatgname,"status":req.body.status}).then((productcatg)=>{
//         res.send("data deleted");
//         res.end();
//     }).catch(err=>{
//         res.send(err);
//         res.end();
//     });
// });

pcatgRoute.route("/delete/:pcatgid").delete((req,res)=>{
    ProductCatg.updateOne({"pcatgid":req.params.pcatgid},{"status":"not available"}).then((productcatg)=>{
        res.send("data deleted");
        res.end();
    }).catch(err=>{
        res.send(err)
    })
});

module.exports=pcatgRoute