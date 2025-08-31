import { useState,useEffect } from "react";

export default function useFetch(url){
    const [data,setData]=useState([])
    const [error,setError]=useState(null)
    const [loading,setLoading]=useState(false)

    useEffect(()=>{
        const  fetchData=async()=>{ //async function to handel fetch data
            setLoading(true) //update loading value 
            try{
                const res= await fetch(url); //send request and wait to get response 
                if(!res.ok){ //if response failed
                    throw new Error("failed to fetch data"); //create error and send to catch and break try
                }
                const resData=await res.json(); // wait response and replace this to object
                setData(resData); //update state of data
            }
            catch(err){
                setError(err.message); //if exist error , update error state 
            }
            finally{ 
                setLoading(false) //after try and catch update loading state to false value
            }
        }
    fetchData(); //call fetching function 
},[url]) //useEffect hook depends of change url 

return {data,error,loading} //return object of states values 
}