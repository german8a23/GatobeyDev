// 'use client'

// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { updateRoom } from "../lib/api";
// import { useStoreButtonEdit } from "../stores/navigation-store-button";
// import { RoomFormEditProps } from "../interfaces/types";

// const roomSchemaEdit = z.object({
//   title: z.string().min(3, "El título debe tener al menos 3 caracteres"),
//   message: z.string().min(5, "El mensaje debe tener al menos 5 caracteres"),

// });


// type RoomFormDataEdit = z.infer<typeof roomSchemaEdit>;



// export default function RoomFormEdit({ roomId, initialData }: RoomFormEditProps) {
//   const { closeForm } = useStoreButtonEdit();
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors, isSubmitting },
//   } = useForm<RoomFormDataEdit>({
//     resolver: zodResolver(roomSchemaEdit),
//     defaultValues: initialData, 
//   });

//   const onSubmitEdit = async (data: RoomFormDataEdit) => {
//     try {
//       const response = await updateRoom(roomId, data);
//       console.log("✅ Sala editada:", response);
//       reset();
//     } catch (err) {
//       console.error("❌ Error:", err)
//     }
//   };

//   return (
//     <div>
//       <form
//         onSubmit={handleSubmit(onSubmitEdit)}
//         className="flex flex-col gap-3 max-w-md mx-auto p-4 border rounded-lg shadow-sm border-gray-200 bg-white"
//       >
//         <p className="text-lg font-semibold text-gray-900">EDIT A ROOM</p>

//         <input
//           type="text"
//           placeholder="Título"
//           {...register("title")}
//           className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none  placeholder:text-gray-400"
//         />
//         {errors.title && (
//           <p className="text-red-500 text-sm">{errors.title.message}</p>
//         )}

//         <textarea
//           placeholder="Mensaje"
//           {...register("message")}
//           className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none  placeholder:text-gray-400 resize-none"
//         />
//         {errors.message && (
//           <p className="text-red-500 text-sm">{errors.message.message}</p>
//         )}

//         <div className="flex justify-end gap-3 mt-2">

//           <button
//             onClick={closeForm}
//             type="button"
//             className="cursor-pointer px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"

//           >
//             Cancel
//           </button>

//           <button
//             type="submit"
//             disabled={isSubmitting}
//             className="cursor-pointer px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//           >
//             {isSubmitting ? "Creando..." : "Edit Room"}
//           </button>
//         </div>
//       </form>
//     </div>


//   )
// }