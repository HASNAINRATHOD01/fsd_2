var expr=require("express")
var app=expr()
var cp=require("cookie-parser")
app.use(cp())
app.use(expr.static("../public",{index:"feedback_form_cookie.html"}))
app.get("/submit-feedback",(req,res)=>{
    feedback=req.query
    res.cookie("feedback",feedback,{maxAge:10000})
    res.send(`thank you for your feedback !<br> 
        <a href=/feedback-detais">show feedback</a>`)
})

app.get("/feedback-details",(req,res)=>{
var feedback=req.cookie.feedback
if(feedback){
res.send(`<h1>Feedback details</h1> <br>
    <h3>name</h3>${req.cookies.name}<br>
    <h3>email</h3>${req.cookies.name}<br>
    <h3>message</h3>${req.cookies.name}<br>
    <h3>rating</h3>${req.cookies.name}<br>

    <a href=/">logout</a>`)
}
else{
    res.send("no details")
}
})
app.listen(8980)