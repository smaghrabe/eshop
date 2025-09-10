import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import Layout from "./Layout";
import { Toaster } from "react-hot-toast";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProductDetails from "./pages/ProductDetails";
import ErrorPage from "./pages/ErrorPage";

function App() {
  return (
    <div className="w-full bg-white text-black">
      <Toaster position="top-center" reverseOrder={false} />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<ProductPage />} />
            <Route
              path="product/:productId"
              element={<ProductDetails />}
            ></Route>
            <Route path="cart" element={<CartPage />}></Route>
          </Route>

          <Route path="login" element={<LoginPage />}></Route>
          <Route path="register" element={<RegisterPage />}></Route>
          <Route path="*" element={<ErrorPage />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
