

// THAT IS POKEMON KIDS GAMES LIKE API TO SEARCH EASILY FIND 


export const Pokemancard=({pokemondata})=>{
    return (
     <>
     
<li className="pokcd">
    <figure className="pokurl">
        <img src={pokemondata.sprites.other.dream_world.front_default} alt={pokemondata.name} />
     <h1 className="pkname">{pokemondata.name}</h1>
    </figure>
    <div className="heads">
    <div className="contant">
    <p>
        {pokemondata.types.map((curType)=>curType.type.name).join(", ")}
    </p>

    </div>
    </div>
    <div className="onect">
        <h1><span>   height: </span> {pokemondata.height}</h1>
        <h1><span>   weight:  </span>{pokemondata.weight}</h1>
        <h1><span>  speed:  </span> {pokemondata.stats[5].base_stat}</h1>
    </div>
    <div className="onect1">
           <h1><span>  experience:  </span> {pokemondata.base_experience}</h1>
        <h1><span>  attact:  </span> {pokemondata.stats[1].base_stat}</h1>
      <h1>
        <p>
            {pokemondata.abilities.map((abilitiinfo)=>abilitiinfo.ability.name).slice(0, 1).join(", ")}
        </p>
    <span>  ability  </span>
       </h1>
    </div>
   
</li>

</>

    )

}