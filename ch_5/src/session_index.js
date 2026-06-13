const expr=require("express")
const app=expr()
const es=require("express-session")
app.use(es({secret:"abc"}))
app.use(expr.urlencoded())
app.use(expr.static("../public",{index:"session_index.html"}))
app.post("/login",(req,res)=>
{
    req.session.username=req.body.username
    res.redirect("/order.html")
})
app.post("/order",(req,res)=>{
    req.session.product=req.body.product
    req.session.quantity=req.body.quantity
    res.redirect("/summary")
})
app.get("/summary",(req,res)=>{
    res.send(`<h2>summary</h2> username${req.session.username}<br>
                                product${req.session.product}<br>
                                quantity${req.session.quantity}`)
})
app.listen(1102)