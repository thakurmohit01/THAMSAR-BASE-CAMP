import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import StayPage from "./pages/StayPage";
import TrekDetailPage from "./pages/TrekDetailPage";
import TreksPage from "./pages/TreksPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="treks" element={<TreksPage />} />
          <Route path="treks/:slug" element={<TrekDetailPage />} />
          <Route path="stay" element={<StayPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
