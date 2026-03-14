
import { RouterProvider } from 'react-router-dom'
import './App.css'
import Routes from './Routes/Routes'
import CartProvider from './context/CartProvider'

function App() {
  

  return (
    <>
    <CartProvider>
      <RouterProvider router={Routes}/>
      </CartProvider>
    </>
  )
}

export default App
