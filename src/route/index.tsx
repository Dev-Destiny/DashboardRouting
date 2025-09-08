import { createBrowserRouter } from "react-router";
import About from "../page/About";
import Contact from "../page/Contact";
import Blog from "../page/Blog";
import Home from "../page/home";
import Dashboard from "../page/Dashboard";

const router = createBrowserRouter([
    
    {
        path:  "/dashboard",
        element: <Dashboard/>,
        children: [
            {
                path: "home",
                element: <Home/>
            },
            {
                path: "about",
                element: <About/>
            },
            {
                path: "contact",
                element: <Contact/>
            },
            {
                path: "blog",
                element: <Blog/>
            }
        ]
    }
])

export default router;