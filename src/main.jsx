// 文件路径：src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { FavoriteProvider } from './context/FavoriteContext'
import router from "./router";
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* FavoriteProvider 将收藏状态注入到应用 */}
    <FavoriteProvider>
 {/* RouterProvider 将路由注入到应用 */}
    <RouterProvider router={router} />
    </FavoriteProvider>
   
  </React.StrictMode>,
);
