import axios from "axios";
import { BASE_URL } from "./publicApi";

const protectedAPI= axios.create({baseURL:BASE_URL})
protectedAPI.interceptors.request.use(config=>{
    const token=localStorage.getItem("acces")
    if(token){
        config.headers["Authorization"]=`Bearer ${token}`
    }
    return config
})

export async function getUserData() {
    try{
    const response=await protectedAPI.get("/api/accounts/me/")
    console.log(response)
    return response
}catch(error){
        console.log(error);
    }
}

export async function createNewURL(url:string,title:string) {
    try{
    const response=await protectedAPI.post("/api/links/",{url,title})
        return response
    }catch(error)
    {
        console.log(error)
    }

}