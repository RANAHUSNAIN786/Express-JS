var express=require('express');
var app=express();
var bodyparser=require('body-parser');
app.use(bodyparser.json());
var cors=require('cors');
app.use(cors());

console.log('My first node app');

app.listen(5000)