import type { MouseEventHandler } from "react"
import { useSelector } from "react-redux";

interface CustomModalProps {
  id: number|null;
  showPopup: boolean;
  setShowPopup: (value: boolean) => void;
}

const CustomModal: React.FC<CustomModalProps> = ({id, showPopup, setShowPopup}) => {

    const allUsers = useSelector((state:any) => state.app.users);

    const singleUser = allUsers.filter((curele:any) => curele.id === id);

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50  bg-black/60">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">

                {/* Close Button */}
                <button
                    onClick={() => setShowPopup(false)}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
                >
                    &times;
                </button>

                {/* Modal Title */}
                <h2 className="text-lg font-semibold mb-4">{singleUser[0].name}</h2>

                {/* Modal Content */}
                <div className="text-gray-700">{singleUser[0].email}</div>
                <div className="text-gray-700">{singleUser[0].age}</div>
                <div className="text-gray-700">{singleUser[0].gender}</div>

                {/* Footer Actions */}
                <div className="mt-4 flex justify-end space-x-2">
                    <button
                        onClick={() => setShowPopup(false)}
                        className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded"
                    >
                        Cancel
                    </button>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded">
                        Save
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CustomModal