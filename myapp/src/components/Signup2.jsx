import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup2 = () => {
  return (
    <div>
        <TextField label="Username" variant="outlined" /> <br /><br />
        <TextField label="Email" variant="outlined" /> <br /><br />
        <TextField label="Password" variant="outlined"/> <br /><br />
        <Button variant="contained">Signup2</Button>
    </div>
  )
}

export default Signup2
