import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  IconButton,
} from '@mui/material';
import {
  Search,
  FavoriteBorder,
  ShoppingBagOutlined,
  KeyboardArrowDown
} from '@mui/icons-material';

const Header = () => {
  return (
    <>
      <AppBar 
        position="static" 
        elevation={0}
        sx={{ 
          bgcolor: 'white',
          zIndex: 1300
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          {/* Logo */}
          <Typography 
            variant="h5" 
            component="div" 
            sx={{ 
              color: 'black',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 0.5
            }}
          >
            Krist
          </Typography>

          {/* Navigation Links */}
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Button 
              component={RouterLink}
              to='/'
              sx={{ 
                color: 'black', 
                textTransform: 'none',
                fontSize: '0.95rem',
                fontWeight: 500
              }}
            >
              Home
            </Button>
            
            <Button 
              component={RouterLink}
              to='/productlist'
              sx={{ 
                color: 'black', 
                textTransform: 'none',
                fontSize: '0.95rem',
                fontWeight: 500
              }}
            >
              Shop
            </Button>

            <Button 
              sx={{ 
                color: 'black', 
                textTransform: 'none',
                fontSize: '0.95rem',
                fontWeight: 500
              }}
            >
              Our Story
            </Button>

            <Button 
              sx={{ 
                color: 'black', 
                textTransform: 'none',
                fontSize: '0.95rem',
                fontWeight: 500
              }}
            >
              Blog
            </Button>

            <Button 
              sx={{ 
                color: 'black', 
                textTransform: 'none',
                fontSize: '0.95rem',
                fontWeight: 500
              }}
            >
              Contact Us
            </Button>
          </Box>

          {/* Right Icons */}
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <IconButton sx={{ color: 'black' }}>
              <Search />
            </IconButton>
            
            <IconButton sx={{ color: 'black' }}>
              <FavoriteBorder />
            </IconButton>
            
            <IconButton sx={{ color: 'black' }}>
              <ShoppingBagOutlined />
            </IconButton>

            <Button 
              component={RouterLink}
              to="/register"
              variant="contained"
              sx={{ 
                bgcolor: 'black',
                color: 'white',
                textTransform: 'none',
                borderRadius: 2,
                px: 3,
                ml: 1,
                '&:hover': {
                  bgcolor: '#333'
                }
              }}
            >
              Login
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
};

export default Header;