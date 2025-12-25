import express from 'express'

const app = express()

const PORT = process.env.PORT || 3000

app.get('/', (req,res)=>{
    res.json({message: 'hello from kube container',
        service: "hello-node",
        pod: process.env.POD_NAME || "unknown",
        time: new Date().toISOString(),
    })
})

app.get('/ready', (req,res)=> res.status(200).send("we are ready"));

app.listen(PORT, ()=>{
    console.log(`app is listening on port ${PORT}`)
})