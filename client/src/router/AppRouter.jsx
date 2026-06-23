import { Route, Routes } from "react-router-dom";
import FromPage from "../modules/fromUs/pages/FormPage";
import DisplayMessagesPage from "../modules/fromUs/pages/DisplayMessagesPage";

export default function AppRouter() {
  return (
    <Routes>
      <Route index path="/" element={<FromPage />} />
      <Route path="/dachbord" element={<DisplayMessagesPage />} />
    </Routes>
  );
}
