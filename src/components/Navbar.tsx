import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router";
import type { AppDispatch } from "../app/store";
import { searchUser } from "../features/userDetailsSlice";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const usersCount = useSelector((state:any) => state.app.users);

    const [searchData, setSearchData] = useState("");
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        dispatch(searchUser(searchData));
    }, [searchData]);

    return (
        <nav className="bg-indigo-600 text-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">

                    {/* Logo */}
                    <div className="flex items-center">
                        <span className="text-2xl font-bold cursor-pointer">
                            MyBlog
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        <NavLink to="/" className={({ isActive }) =>
                            isActive ? "text-yellow-400 font-semibold" : "hover:text-gray-200"
                        }>Create Post</NavLink>
                        <NavLink to="/read" className={({ isActive }) =>
                            isActive ? "text-yellow-400 font-semibold" : "hover:text-gray-200"
                        }>All Posts ({usersCount.length})</NavLink>

                        {/* Search Bar */}
                        <div className="relative">
                            <input
                                type="text"
                                onChange={(e) => setSearchData(e.target.value)}
                                placeholder="Search..."
                                className="border rounded-lg px-3 py-1 text-black focus:outline-none focus:ring-2 focus:ring-indigo-300"
                            />
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
                            {isOpen ? (
                                <span className="text-2xl">✖</span>
                            ) : (
                                <span className="text-2xl">☰</span>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden px-4 pb-4 space-y-2 bg-indigo-500">
                    <a href="#create" className="block hover:text-gray-200">Create Post</a>
                    <a href="#all" className="block hover:text-gray-200">All Posts</a>
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full rounded-lg px-3 py-1 text-black focus:outline-none focus:ring-2 focus:ring-indigo-300"
                    />
                </div>
            )}
        </nav>
    )
}

export default Navbar