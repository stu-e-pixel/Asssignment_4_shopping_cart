import { useContext } from "react";
import { CartCreateContext } from "../context/CreateCartContext";
import { Box, Button, Typography } from "@mui/material";

import { useNavigate } from "react-router-dom";
import {ShoppingCart} from "lucide-react"

const Navbar = () => {
  const navigate = useNavigate();
  const usecartContext = useContext(CartCreateContext);
  if (!usecartContext) {
    throw new Error("Create  context not provided");
  }
  const { cartCount } = usecartContext;
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        p: 2,
        borderBottom: "1px solid #ddd",
      }}
    >
      <Typography variant="h4" fontWeight="bold">
        Shopping Cart
      </Typography>

      <Button
        variant="contained"
        color="primary"
        onClick={() => navigate("/myproduct")}
      >

        <ShoppingCart/>Cart {cartCount}
      </Button>
    </Box>
  );
};

export default Navbar;
