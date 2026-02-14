import { useState, useEffect, useContext } from "react";
import { createContext } from "react";


const Timer = () => {

   const user = useContext()

   // usestate -------------------------///

   // const [count, setcount] = useState(0);

   // const increament = ()=> {
   //    setcount(prev => prev+1)
   // }
   // const decreament = () => {
   //    setcount ( prev => prev - 1)
   // }

   // return (
   //    <div>
   //       <h1>{count}</h1>
   //       <button onClick={increament}>add+</button>
   //       <button onClick={decreament}>reduce-</button>
   //    </div>
   // )



   // useEffect------------------------------///

   // const [second, setSecond] = useState(0);

   // useEffect( () =>{
   //    const interval = setInterval(()=>{
   //       setSecond((prev)=> prev+1)
   //    },1000)

   //   return () => clearInterval((interval))
   // },[]);

   // return <h1>{second}</h1>

   
   


  
}


   const userContext = createContext();

   const contexProvider = ({childern}) => {

      const [user] = useState({name:'aman'});

      return(
         <UserContet.Provider value={user}>
            {children}
         </UserContet.Provider>
      )
   }


export default Timer;