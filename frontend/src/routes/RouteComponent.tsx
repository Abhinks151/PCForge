import { Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
const Home = lazy(() => import("@/pages/Home"));
const Login = lazy(() => import("@/pages/Login"));
const Register = lazy(() => import("@/pages/Register"));
const AppLayout = lazy(() => import("@/layout/AppLayout"));
const ProductListing = lazy(() => import("@/pages/ProductListing"));
const ProtectedRoute = lazy(() => import("@/pages/ProtectedRoute"));
const ProductAdd = lazy(() => import("@/pages/ProductAdd"));
const CartPage = lazy(() => import("@/pages/Cart"));

const RouteCompoenent = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={
            // <PublicRoute>
            <Login />
            // </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            // <PublicRoute>
            <Register />
            // </PublicRoute>
          }
        />

        {/* <Route
          element={
            // <ProtectedRoute>
            <AppLayout />
            // </ProtectedRoute>
          }
        >
          <Route path="/products" element={<ProductListing />} />
        </Route> */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/products" element={<ProductListing />} />
            <Route path="/products/add" element={<ProductAdd />} />
            <Route path="/cart" element={<CartPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Suspense>
  );
};

export default RouteCompoenent;
{
  /* <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/home" element={<Dashboard />} />

          <Route path="/new" element={<BlogForm />} />

          <Route path="/all" element={<BlogList />} />

          <Route path="/edit/:id" element={<BlogForm />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} /> */
}
