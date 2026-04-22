import { Button } from '@mui/material'
import React, { useState } from 'react'

const Name = () => {
    const [text,setText]=useState("")
  return (
    <div>
      <br /><br /><br />
      <h1>welcome to {text}</h1>
      <Button variant='contained' color='success' onClick={()=>setText("react")}>react</Button> &nbsp;&nbsp;
        <Button variant='contained' color='error' onClick={()=>setText("javascript")}>javascript</Button> &nbsp;&nbsp;
        <Button variant='contained' color='warning' onClick={()=>setText("html")}>html</Button> &nbsp;&nbsp;
    </div>
  )
}

export default Name