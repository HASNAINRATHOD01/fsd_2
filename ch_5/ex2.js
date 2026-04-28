var expr=require("express")
var app=expr()
var a={name:'abc'}
app.get("/",function(req,res){
    res.set("content-type","appllication/json")
    //res.write(JSON.stringify(a))
    res.send(a)// same output res.write(JSON.stringify(a))
})
app.listen(5000)