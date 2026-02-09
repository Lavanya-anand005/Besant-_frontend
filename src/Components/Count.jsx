import React, { useState } from "react";


function Count(){
    const[cou,setcount]=useState(0);
    function inc(){
        setcount(cou+1);
    }
    function dec(){
        setcount(cou-1);
    }
    function re(){
        setcount(0);
    }
    return (
        <div>
            <h2>{cou}</h2>
            <button onClick={inc}>increase</button>
            <button onClick={dec}>decrease</button>
            <button onClick={re}>reset</button>
        </div>
    )
}
export default Count;