var expr=require("express")
var app=expr()
//app.get("/name/:uname",(req,res)=>{
  //  res.send(req.params)
  //})
//example
  app.get("/name/:uname/id/:eid",(req,res)=>{
    res.send("welcome "+req.params.uname+".Your id is"+req.params.eid)
})
app.listen(8082)