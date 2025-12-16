

// THAT IS GAME API OF THE KIDS  BABY 

import { useEffect, useState } from "react";
import "./index.css";
import { Pokemancard } from "./Pokemancard";

export const Pokemon=()=>{
    const[pokemondata,setPokemon]=useState([]);
    const[loading,setLoding]=useState(true);
    const[error,seterror]=useState(null);
//this state create a search operation perform 
const[search,setSearch]=useState("");


const API="https://pokeapi.co/api/v2/pokemon?limit=124";

const fetchpokemon=async()=>{
 try {
    const res=await fetch(API);
    const data= await res.json(); //this line of code take data of api on console
    console.log(data);
    // how to target the under api data show on webpage
    // this all are return promise tha using async 
    const detailpokemon=data.results.map(async(currPokemon)=>{
        // console.log(currPokemon.name)
        const res=await fetch(currPokemon.url);
        const data=await res.json();
        // console.log(data);
        return data;
    })
    // console.log(detailpokemon);
    // apply promise 
    const detailresponse= await Promise.all(detailpokemon);
        console.log(detailresponse);
        // detailrespose data are store in setstate under store
        // that means change this data when store this stat like updata or one by one using map array
        setPokemon(detailresponse);
        setLoding(false);

    

 } catch (error) {
    console.log(error);
    setLoding(false);
    seterror(error);
    
 }
}


useEffect(()=>{
    fetchpokemon();
},[]);


// search  fuctionaly of method is use this line of code vvv important
const searchData=pokemondata.filter((currPokemon)=>currPokemon.name.toLowerCase().includes(search.toLowerCase()));

// loading condition let give error than show 

// main purpuse is manlo ki data loading hora hai  tab tak this loading... show kar than data lodded than this condition is false 
if(loading){
    return(
        <div>
            <h1>Loading.......</h1>
        </div>
    );
}


if(error){
    return(
        <div>
            <h1>{error.message}</h1>
        </div>
    )
}

// this is html section pro show on webbrowser
    return(
        <>
      <section className="container">
        <header>
            <h1>Lets Catch Pokemon </h1>
            <div className="inputdata">
            <input type="text" placeholder="search pikemon" value={search} onChange={(e)=>setSearch(e.target.value)}/>
            </div>
        </header>
        <div>
            <ul className="cards">
        {/* apply on this step map method to gain data on api easily  */}
                {/* { pokemondata.map((currPokemon)=>{ */}
                { searchData.map((currPokemon)=>{
                    return <Pokemancard key={currPokemon.id} pokemondata={currPokemon} />
                })}
            </ul>
        </div>
      </section>

    <footer>
    <div className="ft">
        <h1>Create by @SanjayMahato Nepal</h1>
    </div>
</footer>
        </>
    )
}