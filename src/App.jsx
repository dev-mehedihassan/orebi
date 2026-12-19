import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router";
import HomeIndex from './pages/home/HomeIndex'
import ShopIndex from './pages/shop/ShopIndex'
import ContactIndex from './pages/contact/ContactIndex'
import RootLayout from "./components/layouts/RootLayout";
import Error from "./components/common/Error";
import LoginIndex from "./pages/login/LoginIndex";
import SignUpIndex from "./pages/sign-up/SignUpIndex";
import MyAccountLayout from "./components/layouts/MyAccountLayout";
import DashboardIndex from "./pages/dashboard/DashboardIndex";
import CheckoutIndex from "./pages/checkout/CheckoutIndex";
import CartIndex from "./pages/cart/CartIndex";
import SingleProductIndex from "./pages/single-product/SingleProductIndex";
import AboutIndex from "./pages/about/AboutIndex";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />}>
      <Route index element={<HomeIndex />} />
      <Route path="/about" element={<AboutIndex />} />
      <Route path="/shop" element={<ShopIndex />} />
      <Route path="/shop/:id" element={<SingleProductIndex />} />
      <Route path="/cart" element={<CartIndex />} />
      <Route path="/contacts" element={<ContactIndex />} />
      <Route path="/login" element={<LoginIndex />} />
      <Route path="/sign-up" element={<SignUpIndex />} />
      <Route element={<MyAccountLayout />}>
        <Route path="/dashboard" element={<DashboardIndex />} />
        <Route path="/others" element={"This is the others"} />
        <Route path="/downloads" element={"This is the downloads"} />
        <Route path="/addresses" element={"This is the addresses"} />
        <Route path="/account-details" element={"This is the account details"} />
      </Route>
      <Route path="/checkout" element={<CheckoutIndex />} />
      <Route path="*" element={<Error />} />
    </Route>
)
);

function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App
