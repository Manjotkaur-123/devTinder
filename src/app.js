//using expressjs for creating server
//node modules-->all the source code of expressjs come inside node modules,npm i express downloaded code from internet and put it over here
//package.json-->for dependencies,our project is dependent on express & it depends on libraries,downloaded and placed inside node modules folder
//package-lock.json-->
//version of package express=""4.19.2"(^->carot,major version,minor,patch)
//suppose if we have 4.19.2,if we have to do patch change,we will move to 4.19.3
//if we have to do minor change,we will move to 4.20.3(backward compatible)
//if there is a critical change,that will affect everyone,then there will be major change upgrade 5.20.3 which will break the application
//we can also use ~ instead of ^
//^ automatically be updated to new version if any new version comes in...4.x.x
//~ this version is not locked(may be our project will be using updated version)



const express = require('express');
const app=express();

//request handler
app.use("/",(req,res)=>{
    res.send("Hello from dashboard!");
});
app.use("/test",(req,res)=>{
    res.send("Hello from serve!");
});

app.listen(3000,()=>{
    console.log("server is successfully listening on port 3000...");
});
