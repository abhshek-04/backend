require('dotenv').config()

const express = require('express')
const app = express()




app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/abhishek ' , (req , res) =>{
    res.send('you are the best')

})

app.listen(process.env.PORT , () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})