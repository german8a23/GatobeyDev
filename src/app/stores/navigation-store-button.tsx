// import { create } from 'zustand'
// import { dataRooms } from '../interfaces/types';

// export const useStoreButton = create((set: any) => ({
//   isFormOpen: false,
//   toggleForm: () => set({ isFormOpen: true}),
//   closeForm: () => set({ isFormOpen: false }),
// }));

// type StoreState = {
//   isOpen: boolean;
//   selectRoom: dataRooms | null;
//   openForm: (room: dataRooms) => void;
//   closeForm: () => void; 

// };

// export const useStoreButtonEdit = create<StoreState>((set) => ({
//   isOpen: false,
//   selectRoom: null,
//   openForm: (room) => set({isOpen: true, selectRoom: room}),
//   closeForm: () => set({isOpen: false, selectRoom: null})
 
// }));

// type StoreStateDelete = {
//   isOpenDelete: boolean;
//   selectRoomDelete: dataRooms | null;
//   openFormDelete: (room: dataRooms) => void;
//   closeFormDelete: () => void; 

// };

// export const useStoreButtonDelete = create<StoreStateDelete>((set) => ({
//   isOpenDelete: false,
//   selectRoomDelete: null,
//   openFormDelete: (room) => set({isOpenDelete: true, selectRoomDelete: room}),
//   closeFormDelete: () => set({isOpenDelete: false, selectRoomDelete: null})
 
// }));
