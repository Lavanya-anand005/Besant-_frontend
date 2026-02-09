import React, { useState } from "react";
function Namechange(){
    const[nam,setnam]=useState('React');
    function change(){
        if(nam==='React'){
            setnam('JavaScript');
        }
        else{
            setnam('React');
        }
    }

    return(
        <div>
            <h2>{nam}</h2>
            <button onClick={change}>Click to change</button>
        </div>
    )
}
export default Namechange;