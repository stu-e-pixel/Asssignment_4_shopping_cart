import { Box, Toolbar } from "@mui/material";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import ProductList from "../Component/ProductList";

const UserWrappers = () => {
  return (
    <Box>
      <Navbar />
      <ProductList />
      <Box>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default UserWrappers;
