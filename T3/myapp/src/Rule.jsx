export default function Rule(){
    let n="lju"
    return(<>
    <h1>{n}</h1>{/*lju*/}
    <h1>"{n}"</h1>{/*"lju"*/}
    <h1>{"{n}"}</h1>{/*{n}*/}
    <h1>{"n"}</h1>{/*n*/}
    <h1>{n+"text"}</h1>{/*lju text*/}
    <h1>{n.toUpperCase()}</h1>{/*LJU*/}
    <h1>{5+5}</h1>{/*10*/}
    <h1>{[1,2,3]}</h1>{/*123*/}
    <h1>{[1,2,3].join(",")}</h1>{/*1,2,3*/}
    </>)
}