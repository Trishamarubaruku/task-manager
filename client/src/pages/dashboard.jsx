import axios from "axios"
import {useEffect,useState} from "react"

export default function Dashboard(){

const[tasks,setTasks]=useState([])
const[title,setTitle]=useState("")

const token=localStorage.getItem("token")

const fetchTasks=async()=>{

const res=await axios.get(
"http://localhost:5000/api/tasks",
{
headers:{
authorization:token
}
})

setTasks(res.data)

}

useEffect(()=>{

fetchTasks()

},[])

const addTask=async()=>{

await axios.post(
"http://localhost:5000/api/tasks",
{title},
{
headers:{
authorization:token
}
}
)

fetchTasks()

}

const deleteTask=async(id)=>{

await axios.delete(
`http://localhost:5000/api/tasks/${id}`,
{
headers:{
authorization:token
}
})

fetchTasks()

}

return(

<div>

<h1>Task Manager</h1>

<input
placeholder="Task"
onChange={(e)=>setTitle(e.target.value)}
/>

<button onClick={addTask}>
Add Task
</button>

{tasks.map(task=>(

<div key={task.id}>

<h3>{task.title}</h3>

<p>{task.status}</p>

<button
onClick={()=>deleteTask(task.id)}
>
Delete
</button>

</div>

))}

</div>

)

}