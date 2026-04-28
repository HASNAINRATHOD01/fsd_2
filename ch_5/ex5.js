var expr=require("express")
var app=expr()

app.get("/a",(req,res)=>{
var name=req.query.uname
var pass=req.query.pwd
res.send("your name is "+name+" and your password is "+pass)
}).listen(8081)