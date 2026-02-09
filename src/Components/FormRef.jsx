import React, { useEffect, useRef } from "react";

function FormRef(){
    const inputRef=useRef(null);
    useEffect(()=>{
        inputRef.current.focus();
    })
    return(
        <div>
            <form>
                <label>Name:</label>
                <input ref={inputRef} placeholder="enter name:"/>
                <br></br>
                <label>Age:</label>
                <input placeholder="enter age"/>
            </form>
        </div>
    )
}
export default FormRef;