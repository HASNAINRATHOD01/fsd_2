export default function Map1(){
    const arr=[1,2,3,4]
    return (<div>
        {
            arr.map((value)=>{
                return <h2>array element={value}</h2>})
        }
    </div>)
}