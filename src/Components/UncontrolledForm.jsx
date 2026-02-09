import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";


function UncontrolledForm() {
    const { handleSubmit, register, formState: { errors } } = useForm();
    const handledata = (data) => {
        console.log(data);
    }
    const inputRef=useRef(null);
    useEffect(()=>{
        inputRef.current.focus();
    })

    return (
        <div>
            <form>
                <label>FirstName:</label>
                <input {...register('FirstName',
                     { required: 'name is required',
                      minLength: { value: 3, message: "name must be atleast 3 letters" } })} placeholder="enter Name"/>
                <br></br>
                {errors.FirstName && <p style={{ color: "red" }}>{errors.FirstName.message}</p>}
                <br></br>
                <label>Age:</label>
                <input {...register('Age',{
                    
                    required:"Age is required",
                    min:{value:1,message:"Age must be atleast 1"},
                    max:{value:60,message :"Age must be below 60"}})} placeholder="enter age"/>
                <br></br>
                {errors.Age && <p style={{color:"red"}}>{errors.Age.message}</p>}
                <br></br>
                <button onClick={handleSubmit(handledata)}>Submit</button>
            </form>
        </div>
    )
}
export default UncontrolledForm;