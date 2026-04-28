const expr=require("express")
const app=expr()
const es=require("express-session")
app.use(es({secret:"abc"}))
app.use(expr.static("../public"))
app.get("/savesession",(req,res)=>{
    req.session.username=req.query.uname
    req.session.pass=req.query.pwd
    res.redirect("fetchsession")
})
app.get('/fetchsession',(req,res)=>{
    res.write(`<h1>welcome ${req.session.username}</h1>`)
    res.write(`<h1>your password ${req.session.pass}</h1>`)
    res.write(`<a href="/deletesession">Logout</a>`)
    res.send()
})
app.get("/deletesession",(req,res)=>{
    req.session.destroy()
    res.redirect("/")
})
app.listen(2007)