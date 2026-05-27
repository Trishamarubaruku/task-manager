const express=require("express")
const cors=require("cors")
const jwt=require("jsonwebtoken")

const app=express()

app.use(cors())
app.use(express.json())

const SECRET="mysecretkey"

let users=[]
let tasks=[]


// Register

app.post("/api/auth/register",(req,res)=>{

const{name,email,password}=req.body

users.push({
id:Date.now(),
name,
email,
password
})

res.json("Registered")

})


// Login

app.post("/api/auth/login",(req,res)=>{

const {email,password}=req.body

const user=users.find(
u=>u.email===email &&
u.password===password
)

if(!user){
return res.status(400)
.json("Invalid")
}

const token=jwt.sign(
{id:user.id},
SECRET
)

res.json(token)

})



function auth(req,res,next){

const token=req.headers.authorization

if(!token)
return res.status(401)
.json("No token")

try{

const verified=jwt.verify(
token,
SECRET
)

req.user=verified.id

next()

}
catch{

res.status(400)
.json("Bad token")

}

}



// Create Task

app.post("/api/tasks",auth,(req,res)=>{

const task={

id:Date.now(),

title:req.body.title,

status:"Pending",

user:req.user

}

tasks.push(task)

res.json(task)

})



// Get Tasks

app.get("/api/tasks",auth,(req,res)=>{

const myTasks=tasks.filter(
t=>t.user===req.user
)

res.json(myTasks)

})



// Delete Task

app.delete("/api/tasks/:id",auth,(req,res)=>{

tasks=tasks.filter(
t=>t.id!=req.params.id
)

res.json("Deleted")

})



app.listen(
5000,
()=>console.log("running")
)