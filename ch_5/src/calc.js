var expr=require("express")
var app=expr()

app.use(expr.static("../public",{index:"calc.html"}))
app.get("/calc",(req,res)=>
    {
    n1=parseInt(req.query.n1)
    n2=parseInt(req.query.n2)
    if((n1>0)&&(n2>0))
    {
        if(req.query.formula=="add")
        {
            a=n1+n2
            res.write("addition is"+a)        
        }
        else if(req.query.formula=="sub"){
            b=n1-n2
            res.write("subtraction is"+b)
        }
        else if(req.query.formula=="div"){
            c=n1/n2
            res.write("division is"+c)
        }
        else if(req.query.formula=="mul"){
            d=n1*n2
            res.write("multiplication is"+d)
        }
        else{
            res.write("pleas select valid formula")
        }
    }
    else{
        res.write("enter vlid number")
    
    }
    res.send()
})
app.listen(2007)