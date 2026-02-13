import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { ProductListingPage } from "./pages/ProductListingPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { CustomJewelleryPage } from "./pages/CustomJewelleryPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { AccountDashboard } from "./pages/AccountDashboard";
import { AdminDashboard } from "./pages/AdminDashboard";
import { Root } from "./Root";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "products/:category", Component: ProductListingPage },
      { path: "product/:id", Component: ProductDetailPage },
      { path: "custom-jewellery", Component: CustomJewelleryPage },
      { path: "cart", Component: CartPage },
      { path: "checkout", Component: CheckoutPage },
      { path: "account", Component: AccountDashboard },
      { path: "admin", Component: AdminDashboard },
    ],
  },
]);
