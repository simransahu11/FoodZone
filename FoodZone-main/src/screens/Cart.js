import React from 'react';
import { useCart, useDispatchCart } from '../components/ContextReducer';
import { Delete, ShoppingCartCheckout } from '@mui/icons-material';
import { Button, Card, Typography, Divider, Box, IconButton } from '@mui/material';
import styled from '@emotion/styled';

const CartItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid #f0f0f0;
`;

const ItemDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

export default function Cart() {
  const data = useCart();
  const dispatch = useDispatchCart();

  const totalPrice = data.reduce((total, food) => total + food.price, 0);

  const handleCheckOut = async () => {
    const userEmail = localStorage.getItem('userEmail');

    const response = await fetch('http://localhost:5000/api/orderData', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        order_data: data,
        email: userEmail,
        order_date: new Date().toLocaleString(),
      }),
    });

    if (response.status === 200) {
      dispatch({ type: 'DROP' });
    }
  };

  if (data.length === 0) {
    return (
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        minHeight: '60vh',
        textAlign: 'center'
      }}>
        <Typography variant="h4" color="text.secondary" gutterBottom>
          🛒 Your Cart is Empty
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Add some delicious items to get started!
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 800, margin: '2rem auto', padding: '0 1rem' }}>
      <Card sx={{ padding: '2rem', borderRadius: '12px', boxShadow: 3 }}>
        <Typography 
          variant="h4" 
          component="h1" 
          sx={{ 
            mb: 3, 
            textAlign: 'center',
            color: 'success.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1
          }}
        >
          <ShoppingCartCheckout fontSize="large" /> Your Cart
        </Typography>

        <Box sx={{ mb: 3 }}>
          {data.map((food, index) => (
            <React.Fragment key={index}>
              <CartItem>
                <Typography variant="subtitle1" sx={{ minWidth: '2rem' }}>
                  {index + 1}.
                </Typography>
                <ItemDetails>
                  <Typography variant="subtitle1" fontWeight="medium">
                    {food.name}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      Qty: {food.qty}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Size: {food.size}
                    </Typography>
                  </Box>
                </ItemDetails>
                <Typography variant="subtitle1" sx={{ minWidth: '5rem' }}>
                  ₹{food.price}
                </Typography>
                <IconButton
                  color="error"
                  onClick={() => dispatch({ type: 'REMOVE', index })}
                  sx={{ ml: 1 }}
                >
                  <Delete />
                </IconButton>
              </CartItem>
              {index < data.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </Box>

        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          mt: 3,
          pt: 2,
          borderTop: '1px solid #f0f0f0'
        }}>
          <Typography variant="h5" component="div">
            Total: ₹{totalPrice}
          </Typography>
          <Button
            variant="contained"
            color="success"
            size="large"
            onClick={handleCheckOut}
            startIcon={<ShoppingCartCheckout />}
            sx={{ 
              borderRadius: '8px',
              padding: '0.5rem 2rem',
              textTransform: 'none',
              fontSize: '1rem'
            }}
          >
            Check Out
          </Button>
        </Box>
      </Card>
    </Box>
  );
}