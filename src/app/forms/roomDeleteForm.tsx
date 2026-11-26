// 'use client'

// import { useState } from "react";
// import { useStoreButtonDelete } from "../stores/navigation-store-button"
// import { deleteRoom } from "../lib/api";
// import { RoomFormDeleteProps } from "../interfaces/types";

// export default function RoomFormDelete({ roomDeleteId, roomDeleteTitle }: RoomFormDeleteProps) {
//     const { closeFormDelete } = useStoreButtonDelete();
//     const [isSubmitting, setIsSubmitting] = useState(false)

//     const onSubmitDelete = async () => {
//         try {
//             setIsSubmitting(true);
//             const response = await deleteRoom(roomDeleteId);
//             console.log("✅ Sala eliminada:", response);
//             closeFormDelete()

//         } catch (error) {
//             console.log("❌ Error:", error)

//         } finally {
//             setIsSubmitting(false)
//         }
//     };

//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//             <div className="bg-white border-2 border-black p-6 max-w-md mx-4 rounded-lg">
//                 <p className="text-sm mb-4">
//                     Are you sure you want to delete this room <span className="text-sm font-semibold text-gray-900">{roomDeleteTitle}</span>?
//                 </p>

//                 <div className="flex gap-2 justify-end">

//                     <button
//                         onClick={closeFormDelete}
//                         type="button"
//                         className="cursor-pointer px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
//                     >
//                         Cancel
//                     </button>

//                     <button
//                         onClick={onSubmitDelete}
//                         disabled={isSubmitting}
//                         className="cursor-pointer px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                     >
//                         {isSubmitting ? "Deleting..." : "Delete Room"}
//                     </button>


//                 </div>
//             </div>
//         </div>
//     );
// }











































































