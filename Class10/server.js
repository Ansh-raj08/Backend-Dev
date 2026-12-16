import express from 'express';

const app = express()

const port = 5050

import connectDB from './database/mongodb.js'
connectDB()

app.listen(port,()=>{
    console.log('server has started at port',port)
})

