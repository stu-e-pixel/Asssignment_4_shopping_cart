import { useContext } from "react";
import { CartCreateContext } from "../context/CreateCartContext";
import { Box, Typography } from "@mui/material";
import Cart from "../Component/Cart";

const MyProduct = () => {
  const usecartContext = useContext(CartCreateContext);
  if (!usecartContext) {
    throw new Error("Create  context not provided");
  }
  const { cart } = usecartContext;
  return (
    <>
      {cart && (
        <Box>
          <Typography variant="h6" sx={{ mb: 2 }}>
            My cart
          </Typography>
          {cart.length === 0 && (
            <Typography color="text.secondary">No items in cart</Typography>
          )}

          <Cart />
        </Box>
      )}
    </>
  );
};

export default MyProduct;
