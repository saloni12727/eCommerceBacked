const express= require('express');
const productRoute=express.Router();
var Product = require('./product.model');
var multer=require('multer');

//save

productRoute.route('/save').post((req,res)=>{
    let product= new Product(req.body);
    product.save().then(product=>{
     res.send("product save");
     res.end();   
    }).catch(err=>{
        res.send('unable to save to database');
        res.end();
    });
});

//show all

productRoute.route('/show').get((req,res)=>{
    Product.find().then((product)=>{
        res.send(product);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    });
});

//view product by supplier

productRoute.route('/viewbysupplier/:suserid').get((req,res)=>{
    Product.find({"paddby":req.params.suserid}).then((product)=>{
        res.send(product);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end()
    })
})

//save product
 const st = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'./product/productimage')
    },
    filename:(req,file,cb)=>{
        cb(null,file.originalname)
    },
 })

 const upload = multer({storage:st});
 
 productRoute.route('/uploadproductimage').post(upload.single('file'),(req,res)=>{
    res.send("file upload");
    res.end();
 })

 //get product image

 productRoute.route('/getimage/:ppicname').get((req,res)=>{
    //console.log("D:/Project/Backend/server-app/product/productimage/"+req.params.ppicname);
    res.sendFile("D:/MyProject/backend/server-app/product/productimage/"+req.params.ppicname)
 });
//D:/Project/Backend/server-app/product/productimage/
 //update product

//  productRoute.route('/update').put((req,res)=>{
//     let product=new Product(req.body);
//     Product.updateOne({"pid":req.body.pid},{$set:{"pid":req.body.newcode,"pname":req.body.pname,"pdesc":req.body.pdesc,"ppicname":req.body.ppicname,"pcatgid":req.body.pcatgid}}).then((product)=>{
//         if(product.modifiedCount>0)
//             {
//                 res.send("product data updated");
//                 res.end();
//             }
//             else
//             {
//                 res.send("data not modified");
//                 res.end();
//             }
//     }).catch(err=>{
//         res.send(err);
//         res.end();
//     })
//  });


 //show one category product

 productRoute.route('/showbycatgid/:pcatgid').get((req,res)=>{
    Product.find({"pcatgid":req.params.pcatgid}).then((product)=>{
        res.send(product);
        res.end();
    }).catch(err=>{
        res.send(err);
        res.end();
    })
 });
 module.exports=productRoute;