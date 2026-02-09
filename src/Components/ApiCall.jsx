import React, { useState } from "react";
function ApiCall(){
    const[apicall,setapi]=useState([]);
    const handleapi=async ()=>{
        let api=await fetch('https://fakestoreapi.com/products');
        let data= await api.json();
        // console.log(data);
        setapi(data);

    }
    return(
        <div>
            <button onClick={handleapi}>click to display</button>
            {apicall.map((da)=>(
                <div>
                    <h3>Title:{da.title}</h3>
                    <h3>Category:{da.category}</h3>
                    </div>
            ))}
        </div>
    )
}
export default ApiCall