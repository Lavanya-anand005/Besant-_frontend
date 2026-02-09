import React, { useState } from "react";
// import UncontrolledForm from "./Components/UncontrolledForm";
// import FormRef from "./Components/FormRef";

// import Count from "./Components/Count";
// import Namechange from "./Components/Namechange";
// import Arrtraversal from "./Components/Arrtraversal";
// import ApiCall from "./Components/ApiCall";
//  import Product from "./Components/Product";
// import GrocerryList from "./Components/GrocerryList";
import 'bootstrap/dist/css/bootstrap.min.css';
import MoviePage from "./Components/MoviePage";

// import "./App.css";
 function App(){
//     const[hide,sethide]=useState(true);
//     const handlefn = () =>{
// sethide(false);
//     }
    return(
        <div>
            {/* <h1><center>products</center></h1> */}
            {/* <Count/> */}
             {/* <Namechange/>  */}
            {/* <Arrtraversal/> 
             <ApiCall/>    */}
             {/* <button onClick={handlefn}>logout</button> */}
          {/* <Product/> */}
            {/* <UncontrolledForm/> */}
            {/* <FormRef/> */}
            {/* <GrocerryList/> */}
            <MoviePage/>


 {/* {hide? <Product/>:"loged out"} */}
        </div>
    )
 }
 export default App;