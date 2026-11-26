// "use client";

// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { createRoom } from "../lib/api"; 
// import { useStoreButton } from "../stores/navigation-store-button";

// const roomSchemaCreate = z.object({
//   title: z.string().min(3, "El título debe tener al menos 3 caracteres"),
//   message: z.string().min(5, "El mensaje debe tener al menos 5 caracteres"),
// });


// type RoomFormDataCreate = z.infer<typeof roomSchemaCreate>;

// export default function RoomFormCreate() {
//   const { closeForm } = useStoreButton();

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors, isSubmitting },
//   } = useForm<RoomFormDataCreate>({
//     resolver: zodResolver(roomSchemaCreate),
//   });

//   const onSubmitCreate = async (data: RoomFormDataCreate) => {
//     try {
//       const response = await createRoom(data); 
//       console.log("✅ Sala creada:", response);
//       reset();
//     } catch (err) {
//       console.error("❌ Error:", err);
//     }
//   };

//   return (

//     <div>
//       <form
//         onSubmit={handleSubmit(onSubmitCreate)}
//         className="flex flex-col gap-3 max-w-md mx-auto p-4 border rounded-lg shadow-sm border-gray-200 bg-white"
//       >
//         <p className="text-lg font-semibold text-gray-900">CREATE A ROOM</p>

//         <div className="flex flex-col gap-1.5">
//           <input
//             type="text"
//             placeholder="Título"
//             {...register("title")}
//             className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none  placeholder:text-gray-400"
//           />
//           {errors.title && <p className="text-red-500 text-xs">{errors.title.message}</p>}
//         </div>

//         <div className="flex flex-col gap-1.5">
//           <textarea
//             placeholder="Mensaje"
//             rows={4}
//             {...register("message")}
//             className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none  placeholder:text-gray-400 resize-none"
//           />
//           {errors.message && <p className="text-red-500 text-xs">{errors.message.message}</p>}
//         </div>

//         <div className="flex justify-end gap-3 mt-2">
//           <button
//             type="button"
//             onClick={closeForm}
//             className="cursor-pointer px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
//           >
//             Cancel
//           </button>

//           <button
//             type="submit"
//             disabled={isSubmitting}
//             className="cursor-pointer px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//           >
//             {isSubmitting ? "Creando..." : "Create Room"}
//           </button>
//         </div>
//       </form>
//     </div>
//   )
// }



