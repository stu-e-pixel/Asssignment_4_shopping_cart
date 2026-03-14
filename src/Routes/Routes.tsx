import { createBrowserRouter } from "react-router-dom";
import UserWrappers from "../layout/UserWrappers";
import MyProduct from "../pages/MyProduct";

const Routes =createBrowserRouter([
    {
        path:"/",
        element:<UserWrappers/>,
    },
    {
        path:"/myproduct",
        element:<MyProduct/>
    }
])
export default Routes 