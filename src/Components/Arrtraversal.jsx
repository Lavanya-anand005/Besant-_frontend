import React, { useState } from "react";

function Arrtraversal(){
    const[arr1,setarr1]=useState(['Html','javascript','java','node']);
    const[arr,setarr]=useState([{name:'react js', type:'library'},
        {name:'python',type:'language'},
        {name:'angular',type:'framework'},
    ]);
    return(
        <div>
            <h2>show data</h2>
            {arr1.map((details,i)=>(
                <div>
                    <h1>{i=i+1} {details}</h1>
                    </div>
            ))}
            {arr.map((da,i)=>(
                <div>
                    <h3>{i=i+1} Name:{da.name}</h3>
                    <h3>Type:{da.type}</h3>
                    </div>
            ))}
        </div>
    )
}
export default Arrtraversal;