const expr=require("express")
const app=expr()

const es=require("express-session")

app.use(es({
    resave:false,
    saveUninitialized:false,
    secret:'LJU'}))
app.get("/",(req,res)=>{
    if(req.session.page_views){
        req.session.page_views++
        res.send(`<h1 style="color:blue">You have visited the website ${req.session.page_views} times`)
    }
    else{
        req.session.page_views=1
        res.send(`<h1 style="color:green">thank You for visiting the website </h1>`)}
})    
app.listen(2007)