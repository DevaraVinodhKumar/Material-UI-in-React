import React, { useState } from 'react'
import Button from '@mui/material/Button'
const App = () => {
  return (
    <div >
      <p style={{color:"red",marginBottom:"50px"}}>This is P Tag</p>
      <Button variant='contained' sx={{color:"#000", ml:"20px",fontSize:"h2.fontSize",boxShadow:20}}>My Button</Button>
      <p style={{fontWeight:40}}>This is My another p tag</p>
      <Button variant="outlined" sx={{
        borderColor : (theme) => theme.typography.h3.color,
        borderStyle:"solid",
        borderWidth:"2px",
        width:1,
        backgroundColor:"pink",
        color:'black',
        maxWidth:"xl",
        boxShadow:5,
      }}>This My second Button</Button>
      {/* Callback Function for Button */}
      <Button variant="contained" sx={(theme) => ({
        ...theme.typography.h1,
        borderColor : (theme) => theme.typography.h3.color,
        borderStyle:"solid",
        borderWidth:"2px",
        width:1,
        backgroundColor:"pink",
        maxWidth:"xl",
      })
      }>This My second Button</Button>
    </div>
  )
}

export default App