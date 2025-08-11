import { useState } from "react"
import { useDispatch } from "react-redux";
import { createUser, type User } from "../features/userDetailsSlice";
import type { AppDispatch } from "../app/store";
import { useNavigate } from "react-router";

const Create = () => {

    const [users, setUsers] = useState<User>({
        name: "",
        email: "",
        age: 0,
        gender: "",
    });

    const navigate = useNavigate();

    const dispatch = useDispatch<AppDispatch>(); // ✅ typed dispatch

    const getUserData = (e: any) => {
        setUsers({ ...users, [e.target.name]: e.target.value });
    }

    const handleSubmit = (e: any) => {
        e.preventDefault();
        console.log('users', users);
        dispatch(createUser(users));
        navigate('/read');
    }

    return (
        <>
        <h2 className="text-center mt-5">Please fill out the form.</h2>
        <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-10 space-y-4">
            <div>
                <label className="block">Name</label>
                <input
                    type="text"
                    name="name"
                    onChange={getUserData}
                    className="border px-2 py-1 w-full bg-white rounded"
                    placeholder="Enter name"
                />
            </div>

            <div>
                <label className="block">Email</label>
                <input
                    type="email"
                    name="email"
                    onChange={getUserData}
                    className="border px-2 py-1 w-full bg-white rounded"
                    placeholder="Enter email"
                />
            </div>

            <div>
                <label className="block">Age</label>
                <input
                    type="number"
                    name="age"
                    onChange={getUserData}
                    className="border px-2 py-1 w-full bg-white rounded"
                    placeholder="Enter age"
                />
            </div>

            <div>
                <label className="block mb-1">Gender</label>
                <div className="flex items-center space-x-4">
                    <label className="flex items-center space-x-1">
                        <input type="radio" name="gender" value="male" onChange={getUserData} className="accent-indigo-500" />
                        <span>Male</span>
                    </label>
                    <label className="flex items-center space-x-1">
                        <input type="radio" name="gender" value="female" onChange={getUserData} className="accent-indigo-500" />
                        <span>Female</span>
                    </label>
                </div>
            </div>

            <button
                type="submit"
                className="bg-indigo-600 text-white px-4 py-2 rounded"
            >
                Submit
            </button>
        </form>
        </>
    )
}

export default Create