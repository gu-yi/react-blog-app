// 文件路径：src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./router";
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* RouterProvider 将路由注入到应用 */}
    <RouterProvider router={router} />
  </React.StrictMode>,
);
