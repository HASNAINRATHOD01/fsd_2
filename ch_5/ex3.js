var expr=require("express")
var app=expr()
app.get("/",function(req,res){
    res.type("text/plain")
    res.write("welcome to home page")
    res.send()
})
app.get("/about",function(req,res){
    res.type("text/html")
    res.write("<h1>welcome to about page</h1>")
    res.send()
})
app.listen(3002,()=>{
    console.log("server started")
})