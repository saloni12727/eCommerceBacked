var express = require('express');
var bodyparser = require("body-parser");
var cors = require("cors");
var PORT=9999;
var mongoose=require("mongoose");
var db=require("./DB");
var pCatgRoute=require("./product/productcatg.route");
var app=express();

var stateRoute=require("./statecity/state.route");
var cityRoute=require('./statecity/city.route')
var productRoute=require('./product/product.route');
var venderRoute=require('./vender/vender.route');
var customerRoute=require('./customer/customer.route');
const billRoute=require('./bill/bill.route');
const paymentRoute= require('./payment');

app.use(cors());
app.use(bodyparser.json());
app.use(bodyparser.urlencoded({extended:true}));    
app.use("/productcatg",pCatgRoute);
app.use("/state",stateRoute);
app.use("/city",cityRoute);
app.use("/product",productRoute);
app.use("/vender",venderRoute);
app.use("/customer",customerRoute);
app.use("/bill",billRoute);
app.use('/payment',paymentRoute);

mongoose.connect(db.URL,{UseNewUrlParser:true}).then(
    ()=>{console.log("Data base is connected"+db.URL)},
err=>{console.log("can not connect to the database"+err)});

app.listen(PORT,()=>{
    console.log("server is runing on port"+PORT);
})