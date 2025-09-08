import { Outlet } from "react-router";
import { Link } from "react-router";


function Dashboard() {
    // const navbar = [
    //     {
    //         label: "Home",
    //         path: "/dashboard"
    //     },
    //     {
    //         label: "About",
    //         path: "/about"
    //     },
    //     {
    //         label: "Contact",
    //         path: "/contact"
    //     },
    //     {
    //         label: "Blog",
    //         path: "/blog"
    //     }
    // ]
  return (
    <div>
      <nav className="flex px-5 bg-blue-600 text-white items-center justify-between">
        <div className="text-5xl">logo</div>
        <ul className="flex gap-10">

            <Link
            to={"/dashboard/home"}
            >Home
            </Link>

            <Link
            to={"/dashboard/about"}
            >About
            </Link>

            <Link
            to={"contact"}
            >Contact
            </Link>

            <Link
            to={"/dashboard/blog"}
            >
              Blog
            </Link>
            
        </ul>
      </nav>
      <div>
        <Outlet/>
      </div>
    </div>
  )
}

export default Dashboard
