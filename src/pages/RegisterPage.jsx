import React, { useState } from "react";
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Typography,
  Link,
  InputAdornment,
  IconButton
} from '@mui/material';
import {
  Visibility,
  VisibilityOff
} from '@mui/icons-material';

export const RegisterPage = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
  
    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event) => event.preventDefault();
  
    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Login:', { user, password, rememberMe });
    };
  return (
      <Box
      sx={{
        display: 'flex',
        height: '100vh',
        overflow: 'hidden'
      }}
    >
      {/* Cột hình ảnh */}
      <Box
        sx={{
          width: '55%',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f5f5f5'
        }}
      >
        <Box
          component="img"
          src="/public/content.png"
          alt="Login Cover"
          sx={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            display: 'block'
          }}
        />
      </Box>

      {/* Cột Form */}
      <Box
        sx={{
          width: '45%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          background: 'wheat',
          padding: '3rem 2.5rem',
          gap: '2rem'
        }}
      >
        {/* Header */}
        <Box>
          <Typography
            variant="h3"
            sx={{
              fontSize: '2rem',
              fontWeight: 700,
              color: '#1a1a1a',
              margin: 0
            }}
          >
            Đăng kí
          </Typography>
          <Typography
            sx={{
              fontSize: '1rem',
              color: '#666',
              margin: '0.5rem 0 0'
            }}
          >
            Chúc một ngày mới tốt lành
          </Typography>
        </Box>

        {/* Form */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            width: '100%'
          }}
        >
          {/* Họ */}
          <TextField
            label="Họ"
            variant="outlined"
            fullWidth
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#fff',
                borderRadius: '8px',
                '& fieldset': {
                  borderColor: '#e0e0e0',
                  borderWidth: '1.5px',
                },
                '&:hover fieldset': {
                  borderColor: '#000',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#000',
                  borderWidth: '2px',
                }
              },
              '& .MuiInputBase-input': {
                padding: '0.85rem 1rem',
                fontSize: '1rem'
              },
              '& .MuiInputLabel-root': {
                fontSize: '0.9rem',
                color: '#444',
                fontWeight: 500,
                '&.Mui-focused': {
                  color: '#000'
                }
              }
            }}
          />
          {/* Tên */}
          <TextField
            label="Tên"
            variant="outlined"
            fullWidth
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#fff',
                borderRadius: '8px',
                '& fieldset': {
                  borderColor: '#e0e0e0',
                  borderWidth: '1.5px',
                },
                '&:hover fieldset': {
                  borderColor: '#000',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#000',
                  borderWidth: '2px',
                }
              },
              '& .MuiInputBase-input': {
                padding: '0.85rem 1rem',
                fontSize: '1rem'
              },
              '& .MuiInputLabel-root': {
                fontSize: '0.9rem',
                color: '#444',
                fontWeight: 500,
                '&.Mui-focused': {
                  color: '#000'
                }
              }
            }}
          />
          {/* Tài khoản */}
          <TextField
            label="Tài khoản"
            variant="outlined"
            fullWidth
            required
            value={user}
            onChange={(e) => setUser(e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#fff',
                borderRadius: '8px',
                '& fieldset': {
                  borderColor: '#e0e0e0',
                  borderWidth: '1.5px',
                },
                '&:hover fieldset': {
                  borderColor: '#000',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#000',
                  borderWidth: '2px',
                }
              },
              '& .MuiInputBase-input': {
                padding: '0.85rem 1rem',
                fontSize: '1rem'
              },
              '& .MuiInputLabel-root': {
                fontSize: '0.9rem',
                color: '#444',
                fontWeight: 500,
                '&.Mui-focused': {
                  color: '#000'
                }
              }
            }}
          />

          {/* Mật khẩu */}
          <TextField
            label="Mật khẩu"
            variant="outlined"
            type={showPassword ? 'text' : 'password'}
            fullWidth
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#fff',
                borderRadius: '8px',
                '& fieldset': {
                  borderColor: '#e0e0e0',
                  borderWidth: '1.5px',
                },
                '&:hover fieldset': {
                  borderColor: '#000',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#000',
                  borderWidth: '2px',
                }
              },
              '& .MuiInputBase-input': {
                padding: '0.85rem 1rem',
                fontSize: '1rem'
              },
              '& .MuiInputLabel-root': {
                fontSize: '0.9rem',
                color: '#444',
                fontWeight: 500,
                '&.Mui-focused': {
                  color: '#000'
                }
              }
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                    sx={{ color: '#666' }}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Login Button */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              backgroundColor: '#000',
              color: 'white',
              padding: '0.9rem',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: 600,
              textTransform: 'none',
              marginTop: '0.5rem',
              transition: 'background 0.2s',
              '&:hover': {
                backgroundColor: '#333'
              }
            }}
          >
            Đăng kí
          </Button>
        </Box>

        {/* Register Link */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            sx={{
              color: '#666',
              fontSize: '0.95rem',
              margin: 0
            }}
          >
            Bạn đã có tài khoản{' '}
            <Link
              component={RouterLink}
              to="/login"
              underline="hover"
              sx={{
                color: '#000',
                fontWeight: 500,
                cursor: 'pointer'
              }}
            >
              Đăng Nhập
            </Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default RegisterPage;
