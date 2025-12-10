import React from 'react'
import { AppBar, Box, Toolbar, Typography } from "@mui/material"

const Header = () => {
  return (
    <AppBar style={{ flexGrow: 1}}>
        <Toolbar>
            <Typography variant='h5'>
                CRUD
            </Typography>
        </Toolbar>
    </AppBar>
  )
}

export default Header;
