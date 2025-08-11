import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router"
import { updateUser } from "../features/userDetailsSlice";
import type { AppDispatch } from "../app/store";

const Update = () => {
    const { id } = useParams();
    const [updateData, setUpdateData] = useState<any>(null);
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const { users, loading } = useSelector((state: any) => state.app);

    useEffect(() => {
        if (id && Array.isArray(users)) {
            const singleUser = users.filter((ele: any) => ele.id === id);
            if (singleUser.length > 0) {
                setUpdateData(singleUser[0]);
            }
        }
    }, [id, users]);

    const newData = (e:any) => {
        setUpdateData({...updateData, [e.target.name] : e.target.value});
    }

    const handleUpdate = (e:any) => {
        e.preventDefault();
        dispatch(updateUser(updateData));
        navigate('/read');
    }

    console.log('updatedata', updateData);


    return (
        <>
            <h2 className="text-center mt-5">Edit the data.</h2>

            <form className="max-w-sm mx-auto mt-10 space-y-4" onSubmit={handleUpdate}>
                <div>
                    <label className="block">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={updateData?.name || ""}
                        onChange={newData}
                        className="border px-2 py-1 w-full bg-white rounded"
                        placeholder="Enter name"
                    />
                </div>

                <div>
                    <label className="block">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={updateData?.email || ""}
                        onChange={newData}
                        className="border px-2 py-1 w-full bg-white rounded"
                        placeholder="Enter email"
                    />
                </div>

                <div>
                    <label className="block">Age</label>
                    <input
                        type="number"
                        name="age"
                        value={updateData?.age || ""}
                        onChange={newData}
                        className="border px-2 py-1 w-full bg-white rounded"
                        placeholder="Enter age"
                    />
                </div>

                <div>
                    <label className="block mb-1">Gender</label>
                    <div className="flex items-center space-x-4">
                        <label className="flex items-center space-x-1">
                            <input type="radio" name="gender" value="male" 
                            checked={updateData?.gender === 'male'} 
                            onChange={newData}                            
                            className="accent-indigo-500" />
                            <span>Male</span>
                        </label>
                        <label className="flex items-center space-x-1">
                            <input type="radio" name="gender" value="female" 
                            checked={updateData?.gender === 'female'} 
                            onChange={newData}
                            className="accent-indigo-500" />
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

export default Update