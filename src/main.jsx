import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import router from "./routes/router";

const root = document.querySelector("#root");


createRoot(root).render(<RouterProvider router={router}/>)