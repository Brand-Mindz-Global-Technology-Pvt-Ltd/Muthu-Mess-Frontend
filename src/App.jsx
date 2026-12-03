
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

// Frontend pages
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Shop from "./pages/Shop/Shop";
import MyAccount from "./pages/MyAccount/MyAccount";
import Contact from "./pages/Contact/Contact";

// Admin layout
import AdminLayout from "./components/admin/AdminLayout";

// Admin pages
import Dashboard from "./pages/admin/Dashboard";
import Customers from "./pages/admin/Customers";
import Categories from "./pages/admin/Categories";
import Products from "./pages/admin/Products";
import Orders from "./pages/admin/Orders";
import Inventory from "./pages/admin/Inventory";
import Banners from "./pages/admin/Banners";
import CMSPages from "./pages/admin/CMSPages";
import Testimonials from "./pages/admin/Testimonials";
import Profile from "./pages/admin/Profile";
import Settings from "./pages/admin/Settings";

import "./styles/admin-dashboard.css";

// Admin route configuration
function AdminRoutes() {
  const navigate = useNavigate();
  const location = useLocation();

  const adminPages = {
    Dashboard: "/admin/dashboard",
    Customers: "/admin/customers",
    Category: "/admin/categories",
    Products: "/admin/products",
    Orders: "/admin/orders",
    Inventory: "/admin/inventory",
    Banners: "/admin/banners",
    Pages: "/admin/pages",
    Testimonials: "/admin/testimonials",
    Profile: "/admin/profile",
    Settings: "/admin/settings",
  };

  const activePage =
    Object.keys(adminPages).find(
      (page) => adminPages[page] === location.pathname
    ) || "Dashboard";

  const handleNavigate = (page) => {
    navigate(adminPages[page] || "/admin/dashboard");
  };

  return (
    <AdminLayout
      activePage={activePage}
      onNavigate={handleNavigate}
    >
      <Outlet />
    </AdminLayout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Frontend routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/my-account" element={<MyAccount />} />
        <Route path="/contact" element={<Contact />} />

        {/* Admin routes */}
        <Route path="/admin" element={<AdminRoutes />}>
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />
          <Route path="dashboard" element={<Dashboard onNavigate={(page) => {
            // Navigation is handled by AdminLayout.
          }} />} />
          <Route path="customers" element={<Customers />} />
          <Route path="categories" element={<Categories />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="banners" element={<Banners />} />
          <Route path="pages" element={<CMSPages />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
