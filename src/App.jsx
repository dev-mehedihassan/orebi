import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router";
import HomeIndex from './pages/home/HomeIndex'
import ShopIndex from './pages/shop/ShopIndex'
import ContactIndex from './pages/contact/ContactIndex'
import RootLayout from "./components/layouts/RootLayout";
import Error from "./components/common/Error";
import LoginIndex from "./pages/login/LoginIndex";
import SignUpIndex from "./pages/sign-up/SignUpIndex";
import MyAccountIndex from "./pages/my-account/MyAccountIndex";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />}>
      <Route index element={<HomeIndex />} />
      <Route path="/shop" element={<ShopIndex />} />
      <Route path="/contacts" element={<ContactIndex />} />
      <Route path="/login" element={<LoginIndex />} />
      <Route path="/sign-up" element={<SignUpIndex />} />
      <Route path="/my-account" element={<MyAccountIndex />} />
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
