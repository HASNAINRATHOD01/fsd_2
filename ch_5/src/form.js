var expr=require("express")
var app=expr()
app.use(expr.static("../public",{index:"p0.html"}))
app.use(expr.urlencoded())
app.post("/process-post",(req,res)=>{
    res.set("content-type","text/html")
    name=req.body.uname
    if(name=="admin"){
        res.send("welcome"+name)
    }
    else{
        res.send('<h1 style="color:red">please login with admin name </br> <a href="/">login again</a>')
    }
})
app.listen(2007)