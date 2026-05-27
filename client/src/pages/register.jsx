import axios from "axios"
import {useState} from "react"

export default function Register(){

const[name,setName]=useState("")
const[email,setEmail]=useState("")
const[password,setPassword]=useState("")

const register=async()=>{

await axios.post(
"http://localhost:5000/api/auth/register",
{
name,
email,
password
})

window.location="/login"

}

return(

<div>

<h1>Register</h1>

<input
placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={register}>
Register
</button>

</div>

)

}