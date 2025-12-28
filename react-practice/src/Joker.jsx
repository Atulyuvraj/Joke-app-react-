import { useState } from "react"

export default function Joker(){
    
    
     async function getJoke (){
        let res=await fetch(URL)
        let joke1=await res.json()
        setJoke({setup:joke1.setup,punchline:joke1.punchline})
    
   
    }
     const URL="https://official-joke-api.appspot.com/random_joke"
    let [joke,setJoke]=useState(getJoke)
    return(
        <div>
            <h3>Joker</h3>
            <button onClick={getJoke} >ok</button>
            <ul>
                <li>{joke.setup},{joke.punchline} </li>
            </ul>
        </div>
    )
}