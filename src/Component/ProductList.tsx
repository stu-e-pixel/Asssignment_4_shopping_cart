import { useContext, useEffect, useState } from "react";
import { CartCreateContext } from "../context/CreateCartContext";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
} from "@mui/material";

import axios from "axios";
type product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  stock: number;
  warrantyInformation: string;
};

const ProductList = () => {
  const usecartContext = useContext(CartCreateContext);
  if (!usecartContext) {
    throw new Error("Create  context not provided");
  }
  const { dispatch } = usecartContext;
  const [cart, setCart] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://dummyjson.com/products");
      console.log("responce", response);
      setCart(response?.data?.products);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  console.log("cart", cart);
  console.log("error", error);
  console.log("loading", loading);

  return (
    <Box sx={{ padding: 3 }}>
      <Grid container spacing={3}>
        {cart?.map((item: product) => (
          <Card sx={{ maxWidth: 300, borderRadius: 3, boxShadow: 3 }}>
            <CardMedia
              component="img"
              height="160"
              image={item.thumbnail}
              alt={item.title}
            />

            <CardContent>
              <Typography variant="h6">{item.title}</Typography>

              <Typography color="text.secondary">
                Price: ₹{item.price}
              </Typography>

              <Typography color="text.secondary">
                Stock: {item.stock}
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {item.warrantyInformation}
              </Typography>
            </CardContent>

            <Box sx={{ p: 2 }}>
              <Button
                fullWidth
                variant="contained"
                color="primary"
                onClick={() =>
                  dispatch({
                    type: "ADD_ITEM",
                    payload: item,
                  })
                }
              >
                Add To Cart
              </Button>
            </Box>
          </Card>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductList;
