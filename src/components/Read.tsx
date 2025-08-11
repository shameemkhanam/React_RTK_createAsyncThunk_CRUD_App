import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { deleteUser, showUsers } from "../features/userDetailsSlice";
import type { AppDispatch } from "../app/store";
import CustomModal from "./CustomModal";
import { Link, NavLink } from "react-router";

const Read = () => {

    const [showPopup, setShowPopup] = useState(false);
    const [id, setId] = useState<number | null>(null);

    const dispatch = useDispatch<AppDispatch>();

    const { users, loading, searchData } = useSelector((state: any) => state.app);

    const [genderRadioValue, setGenderRadioValue] = useState<string>('');

    useEffect(() => {
        dispatch(showUsers());
    }, []);

    if (loading) {
        return (
            <h2 className="text-center">Loading...</h2>
        )
    }

    return (
        <>

            <div className="flex items-center space-x-4 justify-center mt-5">
                <label className="flex items-center space-x-1">
                    <input type="radio"
                        name="gender"
                        checked={genderRadioValue === ""}
                        onChange={(e) => setGenderRadioValue("")}
                        className="accent-indigo-500" />
                    <span>All</span>
                </label>
                <label className="flex items-center space-x-1">
                    <input type="radio"
                        name="gender"
                        value="male"
                        checked={genderRadioValue === "male"}
                        onChange={(e) => setGenderRadioValue(e.target.value)}
                        className="accent-indigo-500" />
                    <span>Male</span>
                </label>
                <label className="flex items-center space-x-1">
                    <input type="radio"
                        name="gender"
                        value="female"
                        checked={genderRadioValue === "female"}
                        onChange={(e) => setGenderRadioValue(e.target.value)}
                        className="accent-indigo-500" />
                    <span>Female</span>
                </label>
            </div>

            {showPopup && <CustomModal id={id} showPopup={showPopup} setShowPopup={setShowPopup} />}
            {
                users &&
                users
                    .filter((ele: any) => {
                        if (searchData.length == 0) {
                            return ele;
                        }
                        else {
                            return ele.name.toLowerCase().includes(searchData.toLowerCase());
                        }
                    })
                    .filter((ele: any) => {
                        return genderRadioValue === '' || ele.gender === genderRadioValue;
                    })

                    .map((curele: any) => {
                        return <div key={curele.id} className="max-w-lg mx-auto p-4">
                            <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition flex flex-col items-center justify-between">
                                <h2 className="text-lg font-semibold mb-1">{curele.name}</h2>
                                <p className="text-gray-600 text-sm mb-2">{curele.email}</p>
                                <p className="text-sm">
                                    <span className="font-medium">Age:</span> {curele.age}
                                </p>
                                <p className="text-sm">
                                    <span className="font-medium">Gender:</span> {curele.gender}
                                </p>
                                <div className="space-x-4 mt-2">
                                    <button onClick={() => [setId(curele.id), setShowPopup(true)]} className="hover:underline text-blue-600 hover:cursor-pointer">View</button>
                                    <Link to={`/edit/${curele.id}`} className="hover:underline text-blue-600 hover:cursor-pointer">Edit</Link>
                                    <button onClick={() => dispatch(deleteUser(curele.id))} className="hover:underline text-blue-600 hover:cursor-pointer">Delete</button>
                                </div>
                            </div>
                        </div>
                    })
            }
        </>
    )
}

export default Read