import React from 'react'
import {
  Box,
  Grid,
  Typography,
  Checkbox,
  FormControlLabel,
  Slider,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  IconButton,
  Select,
  MenuItem,
  Pagination,
  Breadcrumbs,
  Link,
  Collapse
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';


const ProductDetails = () => {
  return (
    <>
    <Box container >
        <Breadcrumbs sx={{ mb: 3 }}>
                  <Link component={RouterLink} to={'/productlist'} underline="hover" color="inherit">Shop</Link>
                  <Typography color="text.primary">All Products</Typography>

                </Breadcrumbs>
    </Box>
    </>
  )
}

export default ProductDetails