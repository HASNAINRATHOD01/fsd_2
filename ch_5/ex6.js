var expr=require("express")
var app=expr()
app.get("/",(req,res)=>{
    res.send(`<form action="/user"> 
        <input type="text" name="uname"><br><br>
        <input type="password" name="pwd"><br><br>
        <input type="submit"></form>`)
})
app.get("/user",(req,res)=>{
    res.send("welcome "+req.query.uname+" your password is "+req.query.pwd)
})
app.listen(8081)