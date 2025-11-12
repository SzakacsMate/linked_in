import { useState, type FormEvent } from "react"
import { createNewURL } from "../services/protectedApi"

const NewUrlComponent=()=>{
    const[url,setUrl]=useState("")
    const[title,setTitle]=useState("")

    const addUrl=(e:FormEvent)=>{
e.preventDefault()
createNewURL(url,title)
    }
    return(
        <div>
            <form onSubmit={addUrl}>
                <label htmlFor="">URL:<br/>
                <input type="text" value={url} onChange={(e)=>setUrl(e.target.value)} />
                <br/></label>
                <label htmlFor="">title<br/>
                <input type="text"value={title} onChange={(e)=>setTitle(e.target.value)} /></label><br/>
                <button type="submit">Add Title</button>
            </form>
        </div>
    )
}