import React, { useState } from 'react';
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
import {
  GridView,
  ViewList,
  FavoriteBorder,
  ShoppingCartOutlined,
  Visibility,
  Add,
  Remove,
  ExpandLess,
  ExpandMore
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';

const ProductList = () => {
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [sortBy, setSortBy] = useState('latest');
  const [viewMode, setViewMode] = useState('grid');
  const [categoriesOpen, setCategoriesOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);
  const [colorOpen, setColorOpen] = useState(true);
  const [sizeOpen, setSizeOpen] = useState(true);

  const categories = [
    { name: 'Men', count: null, hasSubcategories: true },
    { name: 'Women', count: null, hasSubcategories: true },
    { name: 'Kids', count: null, hasSubcategories: true },
    { name: 'Bags', count: null, hasSubcategories: true },
    { name: 'Belts', count: null, hasSubcategories: false },
    { name: 'Wallets', count: null, hasSubcategories: false },
    { name: 'Watches', count: null, hasSubcategories: false },
    { name: 'Accessories', count: null, hasSubcategories: false },
    { name: 'Winter Wear', count: null, hasSubcategories: false }
  ];

  const colors = [
    { name: 'Red', count: 10, color: '#ff0000' },
    { name: 'Blue', count: 14, color: '#0000ff' },
    { name: 'Orange', count: 8, color: '#ff8800' },
    { name: 'Black', count: 9, color: '#000000' },
    { name: 'Green', count: 4, color: '#00ff00' },
    { name: 'Yellow', count: 2, color: '#ffff00' }
  ];

  const sizes = [
    { name: 'S', count: 6 },
    { name: 'M', count: 20 },
    { name: 'L', count: 7 },
    { name: 'XL', count: 16 },
    { name: 'XXL', count: 10 },
    { name: 'XXXL', count: 2 }
  ];

  const products = [
    {
      id: 1,
      name: 'Allen Solly',
      description: 'Women Textured Handbag Bag',
      price: 80.00,
      originalPrice: 100.00,
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop'
    },
    {
      id: 2,
      name: 'Louis Philippe Sport',
      description: 'Polo Collar T-Shirt',
      price: 50.00,
      originalPrice: 85.00,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop'
    },
    {
      id: 3,
      name: 'Adidas',
      description: 'Men adidas Running Shoes',
      price: 60.00,
      originalPrice: 75.00,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'
    },
    {
      id: 4,
      name: 'Roadster',
      description: 'Printed Cotton T-Shirt',
      price: 38.00,
      originalPrice: 40.00,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'
    },
    {
      id: 5,
      name: 'US Polo',
      description: 'Tailored Cotton Casual Shirt',
      price: 40.00,
      originalPrice: 55.00,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop'
    },
    {
      id: 6,
      name: 'Zyla',
      description: 'Women Sandals',
      price: 35.00,
      originalPrice: 40.00,
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop'
    },
    {
      id: 7,
      name: 'YK Disney',
      description: 'Girls Pink Woven Printed Dress',
      price: 80.00,
      originalPrice: 100.00,
      image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&h=400&fit=crop'
    },
    {
      id: 8,
      name: 'Arrow',
      description: 'Casual Blue Jeans',
      price: 60.00,
      originalPrice: 60.00,
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop'
    },
    {
      id: 9,
      name: 'Trendyol',
      description: 'Floral Embroidered Maxi Dress',
      price: 35.00,
      originalPrice: 43.00,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop'
    },
    {
      id: 10,
      name: 'Allen Solly',
      description: 'Brown Leather Jacket',
      price: 60.00,
      originalPrice: 75.00,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'
    },
    {
      id: 11,
      name: 'US Polo',
      description: 'Casual Shoe for Men',
      price: 40.00,
      originalPrice: 50.00,
      image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400&h=400&fit=crop'
    },
    {
      id: 12,
      name: 'Gucci',
      description: 'Leather Hand Purse',
      price: 40.00,
      originalPrice: 60.00,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop'
    }
  ];

  return (
    <Box sx={{ bgcolor: '#fafafa', minHeight: '100vh', py: 4 }}>
      <Box sx={{ px: { xs: 3, md: 6, lg: 8 } }}>
        {/* Breadcrumbs */}
        <Breadcrumbs sx={{ mb: 3 }}>
          <Link component={RouterLink} to={'/'} underline="hover" color="inherit">Shop</Link>
          <Typography color="text.primary">All Products</Typography>
        </Breadcrumbs>

        <Box sx={{ 
  display: 'flex', 
  gap: 3, 
  flexDirection: { xs: 'column', md: 'row' },  // Mobile: column, Desktop: row
  alignItems: 'flex-start'  // Không stretch chiều cao – sidebar cao bao nhiêu thì cao bấy nhiêu
}}>
  {/* Sidebar Filters */}
  <Box sx={{ 
    width: { xs: '100%', md: '15%' },  // Tương đương md={3}/12
    flexShrink: 0  // Không cho co lại
  }}>
    {/* Product Categories */}
    <Box sx={{ bgcolor: 'white', p: 2, mb: 2, borderRadius: 1 }}>
      <Box
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', mb: 2 }}
        onClick={() => setCategoriesOpen(!categoriesOpen)}
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Product Categories
        </Typography>
        {categoriesOpen ? <ExpandLess /> : <ExpandMore />}
      </Box>
      <Collapse in={categoriesOpen}>
        {categories.map((cat) => (
          <Box key={cat.name} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <FormControlLabel
              control={<Checkbox size="small" />}
              label={cat.name}
              sx={{ flex: 1 }}
            />
            {cat.hasSubcategories && (
              <IconButton size="small">
                <Add fontSize="small" />
              </IconButton>
            )}
          </Box>
        ))}
      </Collapse>
    </Box>

    {/* Filter by Price */}
    <Box sx={{ bgcolor: 'white', p: 2, mb: 2, borderRadius: 1 }}>
      <Box
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', mb: 2 }}
        onClick={() => setPriceOpen(!priceOpen)}
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Filter by Price
        </Typography>
        {priceOpen ? <ExpandLess /> : <ExpandMore />}
      </Box>
      <Collapse in={priceOpen}>
        <Typography variant="body2" sx={{ mb: 2 }}>
          Price: ${priceRange[0]} - ${priceRange[1]}
        </Typography>
        <Slider
          value={priceRange}
          onChange={(e, newValue) => setPriceRange(newValue)}
          valueLabelDisplay="auto"
          min={0}
          max={5000}
          sx={{ color: 'black' }}
        />
      </Collapse>
    </Box>

    {/* Filter by Color */}
    <Box sx={{ bgcolor: 'white', p: 2, mb: 2, borderRadius: 1 }}>
      <Box
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', mb: 2 }}
        onClick={() => setColorOpen(!colorOpen)}
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Filter by Color
        </Typography>
        {colorOpen ? <ExpandLess /> : <ExpandMore />}
      </Box>
      <Collapse in={colorOpen}>
        {colors.map((color) => (
          <Box key={color.name} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 16, height: 16, bgcolor: color.color, borderRadius: 0.5, border: '1px solid #ddd' }} />
              <Typography variant="body2">{color.name}</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">({color.count})</Typography>
          </Box>
        ))}
      </Collapse>
    </Box>

    {/* Filter by Size */}
    <Box sx={{ bgcolor: 'white', p: 2, borderRadius: 1 }}>
      <Box
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', mb: 2 }}
        onClick={() => setSizeOpen(!sizeOpen)}
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Filter by Size
        </Typography>
        {sizeOpen ? <ExpandLess /> : <ExpandMore />}
      </Box>
      <Collapse in={sizeOpen}>
        {sizes.map((size) => (
          <Box key={size.name} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <FormControlLabel
              control={<Checkbox size="small" />}
              label={size.name}
            />
            <Typography variant="body2" color="text.secondary">({size.count})</Typography>
          </Box>
        ))}
      </Collapse>
    </Box>
  </Box>

  {/* Products Grid */}
  <Box sx={{ 
    flex: 1,  
    minWidth: 0  
  }}>
    {/* Toolbar */}
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
      <Box sx={{ display: 'flex', gap: 1 }}>
        <IconButton
          sx={{ bgcolor: viewMode === 'grid' ? 'black' : 'white', color: viewMode === 'grid' ? 'white' : 'black' }}
          onClick={() => setViewMode('grid')}
        >
          <GridView />
        </IconButton>
        <IconButton
          sx={{ bgcolor: viewMode === 'list' ? 'black' : 'white', color: viewMode === 'list' ? 'white' : 'black' }}
          onClick={() => setViewMode('list')}
        >
          <ViewList />
        </IconButton>
      </Box>

      <Select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        size="small"
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="latest">Sort by latest</MenuItem>
        <MenuItem value="price-low">Price: Low to High</MenuItem>
        <MenuItem value="price-high">Price: High to Low</MenuItem>
        <MenuItem value="name">Name: A to Z</MenuItem>
      </Select>
    </Box>

    {/* Products Grid */}
    <Grid container spacing={11}>
      {products.map((product) => (
        <Grid item xs={12} sm={6} md={4} key={product.id}>
          <Card
            sx={{
              position: 'relative',
              '&:hover .product-actions': {
                opacity: 1
              }
            }}
          >
            <Box sx={{ position: 'relative' }}>
              <Link component={RouterLink} to={`/productdetails/${product.id}`} style={{ textDecoration: 'none' }}>
              <CardMedia
                component="img"
                height="300"
                image={product.image}
                alt={product.name}
              />
              </Link>
              <Box
                className="product-actions"
                sx={{
                  position: 'absolute',
                  top: 10,
                  right: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                  opacity: 0,
                  transition: 'opacity 0.3s'
                }}
              >
                <IconButton sx={{ bgcolor: 'white', '&:hover': { bgcolor: 'black', color: 'white' } }} size="small">
                  <FavoriteBorder fontSize="small" />
                </IconButton>
                <IconButton sx={{ bgcolor: 'white', '&:hover': { bgcolor: 'black', color: 'white' } }} size="small">
                  <ShoppingCartOutlined fontSize="small" />
                </IconButton>
                <IconButton sx={{ bgcolor: 'white', '&:hover': { bgcolor: 'black', color: 'white' } }} size="small">
                  <Visibility fontSize="small" />
                </IconButton>
              </Box>
            </Box>
            <Link component={RouterLink} to={`/productdetails/${product.id}`} style={{ textDecoration: 'none', color:'inherit' }}>
            <CardContent>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {product.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {product.description}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  ${product.price.toFixed(2)}
                </Typography>
                {product.originalPrice > product.price && (
                  <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                    ${product.originalPrice.toFixed(2)}
                  </Typography>
                )}
              </Box>
            </CardContent>
            </Link>
            <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
              <Button
                variant="outlined"
                fullWidth
                sx={{
                  color: 'black',
                  borderColor: 'black',
                  '&:hover': {
                    bgcolor: 'black',
                    color: 'white',
                    borderColor: 'black'
                  }
                }}
              >
                Add to Cart
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>

    {/* Pagination */}
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
      <Pagination
        count={5}
        variant="outlined"
        shape="rounded"
        sx={{
          '& .MuiPaginationItem-root': {
            '&.Mui-selected': {
              bgcolor: 'black',
              color: 'white'
            }
          }
        }}
      />
    </Box>
  </Box>
</Box>
      </Box>
    </Box>
  );
};

export default ProductList;