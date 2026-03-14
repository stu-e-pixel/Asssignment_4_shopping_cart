import { useContext } from "react";
import { CartCreateContext } from "../context/CreateCartContext";
import { Box, IconButton, Stack, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";

const Cart = () => {
  const usecartContext = useContext(CartCreateContext);
  if (!usecartContext) {
    throw new Error("Create  context not provided");
  }
  const { cart, dispatch, totalPrice } = usecartContext;
  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", borderRadius: "10px" }}
    >
      <Stack spacing={2}>
        {cart.map((item) => (
          <Box
            key={item.id}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              borderBottom: "1px solid #eeeeee",
              pb: 1,
            }}
          >
            <Box
              component="img"
              src={item.thumbnail}
              sx={{
                width: 70,
                height: 70,
                borderRadius: 2,
                objectFit: "cover",
              }}
            />
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight="bold">{item.title}</Typography>
              <Typography variant="body2">₹ {item.price}</Typography>
              <Typography variant="body2">Qty : {item.qty}</Typography>
            </Box>
            <Stack direction="row" spacing={1}>
              <IconButton
                size="small"
                onClick={() =>
                  dispatch({
                    type: "INCREASE_QTY",
                    payload: item.id,
                  })
                }
              >
                <AddIcon />
              </IconButton>

              <IconButton
                size="small"
                onClick={() =>
                  dispatch({
                    type: "DECRESE_QTY",
                    payload: item.id,
                  })
                }
              >
                <RemoveIcon />
              </IconButton>

              <IconButton
                color="error"
                size="small"
                onClick={() =>
                  dispatch({
                    type: "REMOVE_ITEM",
                    payload: item.id,
                  })
                }
              >
                <DeleteIcon />
              </IconButton>
            </Stack>
          </Box>
        ))}
      </Stack>
      <Typography variant="h3">totalPrice : {totalPrice}</Typography>
    </Box>
  );
};

export default Cart;
