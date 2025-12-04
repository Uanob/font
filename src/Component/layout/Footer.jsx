import React from 'react';
import {
  Box,
  Grid,
  Typography,
  TextField,
  IconButton,
  Link
} from '@mui/material';
import {
  Phone,
  Email,
  LocationOn,
  Facebook,
  Instagram,
  Twitter,
  ArrowForward
} from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#1a1a2e',
        color: 'white',
        pt: 6,
        pb: 3
      }}
    >
      <Box sx={{ px: { xs: 3, md: 6, lg: 8 } }}>
        <Grid container spacing={24}>
          {/* Logo & Contact Info */}
          <Grid item xs={12} md={3}>
            <Typography 
              variant="h5" 
              sx={{ 
                fontWeight: 700,
                mb: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 0.5
              }}
            >
              Krist
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Phone sx={{ fontSize: 20 }} />
                <Typography variant="body2">(704) 555-0127</Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Email sx={{ fontSize: 20 }} />
                <Typography variant="body2">krist@example.com</Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <LocationOn sx={{ fontSize: 20, mt: 0.3 }} />
                <Typography variant="body2">
                  3891 Ranchview Dr. Richardson,<br />
                  California 62639
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Information */}
          <Grid item xs={6} md={2}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Information
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#ddd' } }}>
                My Account
              </Link>
              <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#ddd' } }}>
                Login
              </Link>
              <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#ddd' } }}>
                My Cart
              </Link>
              <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#ddd' } }}>
                My Wishlist
              </Link>
              <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#ddd' } }}>
                Checkout
              </Link>
            </Box>
          </Grid>

          {/* Service */}
          <Grid item xs={6} md={2}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Service
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#ddd' } }}>
                About Us
              </Link>
              <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#ddd' } }}>
                Careers
              </Link>
              <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#ddd' } }}>
                Delivery Information
              </Link>
              <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#ddd' } }}>
                Privacy Policy
              </Link>
              <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#ddd' } }}>
                Terms & Conditions
              </Link>
            </Box>
          </Grid>

          {/* Subscribe */}
          <Grid item xs={12} md={5}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Subscribe
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, color: '#ccc', lineHeight: 1.6 }}>
              Enter your email below to be the first to know about new collections and product launches.
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                placeholder="Your Email"
                variant="outlined"
                size="small"
                fullWidth
                InputProps={{
                  startAdornment: <Email sx={{ mr: 1, color: '#999', fontSize: 20 }} />
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#2a2a3e',
                    borderRadius: 1,
                    '& fieldset': {
                      borderColor: 'transparent'
                    },
                    '&:hover fieldset': {
                      borderColor: '#555'
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#666'
                    },
                    '& input': {
                      color: 'white',
                      fontSize: '0.9rem'
                    }
                  }
                }}
              />
              <IconButton 
                sx={{ 
                  bgcolor: 'white',
                  color: 'black',
                  '&:hover': {
                    bgcolor: '#ddd'
                  }
                }}
              >
                <ArrowForward />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        {/* Bottom Section */}
        <Box 
          sx={{ 
            mt: 6,
            pt: 3,
            borderTop: '1px solid #333',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2
          }}
        >
          {/* Payment Methods */}
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Box sx={{ bgcolor: 'white', px: 1.5, py: 0.5, borderRadius: 0.5 }}>
              <Typography sx={{ color: 'black', fontSize: '0.7rem', fontWeight: 700 }}>VISA</Typography>
            </Box>
            <Box sx={{ bgcolor: 'white', px: 1, py: 0.5, borderRadius: 0.5, display: 'flex', gap: 0.3 }}>
              <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: 'red' }} />
              <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: 'orange' }} />
            </Box>
            <Box sx={{ bgcolor: 'white', px: 1.5, py: 0.5, borderRadius: 0.5 }}>
              <Typography sx={{ color: '#1434CB', fontSize: '0.7rem', fontWeight: 700 }}>PAYPAL</Typography>
            </Box>
            <Box sx={{ bgcolor: 'white', px: 1.5, py: 0.5, borderRadius: 0.5 }}>
              <Typography sx={{ color: 'black', fontSize: '0.7rem', fontWeight: 700 }}>APPLE PAY</Typography>
            </Box>
            <Box sx={{ bgcolor: 'white', px: 1.5, py: 0.5, borderRadius: 0.5 }}>
              <Typography sx={{ color: 'black', fontSize: '0.7rem', fontWeight: 700 }}>GPay</Typography>
            </Box>
          </Box>

          {/* Copyright */}
          <Typography variant="body2" sx={{ color: '#999', fontSize: '0.85rem' }}>
            ©2023 Krist All Rights are reserved
          </Typography>

          {/* Social Media */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton 
              size="small"
              sx={{ 
                color: 'white',
                '&:hover': { color: '#ddd' }
              }}
            >
              <Facebook />
            </IconButton>
            <IconButton 
              size="small"
              sx={{ 
                color: 'white',
                '&:hover': { color: '#ddd' }
              }}
            >
              <Instagram />
            </IconButton>
            <IconButton 
              size="small"
              sx={{ 
                color: 'white',
                '&:hover': { color: '#ddd' }
              }}
            >
              <Twitter />
            </IconButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;