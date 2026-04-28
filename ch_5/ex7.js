var expr=require("express")
var app=expr()
app.use(expr.urlencoded({extended:true}))
app.get("/",(req,res)=>{
    res.send(`<form action="/user" method="post"> 
        <input type="text" name="uname"><br><br>
        <input type="password" name="pwd"><br><br>
        <input type="submit"></form>`)
    
})
app.post("/user",(req,res)=>{
    res.send("welcome "+req.body.uname+" your password is "+req.body.pwd)
})
app.listen(8087)