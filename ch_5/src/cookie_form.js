// write an express js code to create cookies of submited vlaues of form parform following task 
// 1.create html file having a form of fname.lname,password,submit button
// 2. once te form submited store all the values to the respective coookies to on next pages
// 3 to reditecte to /admin page and clear cookie set for last name desplay remaing cookies on this page use post page 

var expr=require("express")
var app=expr()
var cp=require("cookie-parser")

app.use(cp())
app.use(expr.urlencoded())
app.use(expr.static("../public",{index:"cookie_form.html"}))
app.post("/next",(req,res)=>{
    res.cookie("fname",req.body.fname)
    res.cookie("lname",req.body.lname)
    res.cookie("password",req.body.pwd)
    res.redirect("/admin")})
app.get("/admin",(req,res)=>{
    res.clearCookie("lname")
    res.write("firstname  "+req.cookies.fname)
    res.write("password  "+req.cookies.password)
    res.send()
})
app.listen(8087)