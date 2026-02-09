import axios from "axios";
import React, { useEffect, useState } from "react";
function GrocerryList() {
    const [item, setitem] = useState("");
    const[list,setlist]=useState([]);
    const handledata = (e) => {
        setitem(e.target.value)
    };

    
    useEffect(()=>{
        handleget();
    },[]);

    const handleget= async ()=>
    {
        let apidata=await axios.get("http://localhost:3000/todoList");
        setlist(apidata.data);
        // console.log(data);
    }

    const handleadd=async()=>{
        let body={
            product:item
        }
        let apidata=await axios.post("http://localhost:3000/todoList",body);
        handleget()
    }

    const handledelete=async(id)=>{
        let apidata=await axios.delete("http://localhost:3000/todoList/" + id);
        // console.log(id)
        handleget()
    }

    const handledit=async(data)=>{
        let editdata=prompt("enter your edited item",data.product)
        let body={
            id:data.id,
            product:editdata
        }
        let apidata=await axios.put("http://localhost:3000/todoList/" +data.id,body);
        handleget()
    }
    return (
        <div>
            <h1>GrocerryList</h1>
            <input onChange={handledata} placeholder="enter ur item" />
            <button onClick={handleadd} type="button" className="btn btn-primary ms-3">Add</button>
            {list.map((da,i)=>{
                return(
                <div>
                    <h3>{i+1}.{da.product}</h3>
                    <button onClick={()=>handledit(da)} type="button" className="btn btn-secondary ms-3">edit</button>
                    <button onClick={()=> handledelete(da.id)} type="button" className="btn btn-danger ms-3">delete</button>
                    </div>
                )
            })}

        </div>
    )
}
export default GrocerryList;