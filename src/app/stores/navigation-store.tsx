// import { create } from "zustand"

// export type PageType =
//   | "home"
//   | "about"
//   | "contact"
//   | "policy"
//   | "mission"
//   | "message"

// interface NavigationState {
//   currentPage: PageType
//   previousPage: PageType | null
//   history: PageType[]

//   // Actions
//   navigateTo: (page: PageType) => void

// }

// export const useNavigationStore = create<NavigationState>((set, get) => ({
//   currentPage: "home",
//   previousPage: null,
//   history: ["home"],

//   navigateTo: (page: PageType) => {
//     const { currentPage, history } = get()
//     set({
//       previousPage: currentPage,
//       currentPage: page,
//       history: [...history, page],
//     })
//   },
  
// }))













// // import { create } from "zustand"

// // export type PageType =
// //   | "home"
// //   | "about"
// //   | "contact"
// //   | "policy"
// //   | "mission"
// //   | "message"

// // interface NavigationState {
// //   currentPage: PageType
// //   previousPage: PageType | null
// //   history: PageType[]

// //   // Actions
// //   navigateTo: (page: PageType) => void
// //   goBack: () => void
// //   // clearHistory: () => void
// // }

// // export const useNavigationStore = create<NavigationState>((set, get) => ({
// //   currentPage: "home",
// //   previousPage: null,
// //   history: ["home"],

// //   navigateTo: (page: PageType) => {
// //     const { currentPage, history } = get()
// //     set({
// //       previousPage: currentPage,
// //       currentPage: page,
// //       history: [...history, page],
// //     })
// //   },

// //     goBack: () => {
// //     const { history, currentPage } = get()
// //       const newHistory = [...history]
// //       newHistory.pop() // quita la página actual

// //       set({
// //         previousPage: currentPage,
// //         history: newHistory,
// //       })
// //   },

// //   // goBack: () => {
// //   //   const { history, currentPage } = get()
// //   //   if (history.length > 1) {
// //   //     const newHistory = [...history]
// //   //     newHistory.pop() // quita la página actual
// //   //     const previousPage = newHistory[newHistory.length - 1]

// //   //     set({
// //   //       previousPage: currentPage,
// //   //       currentPage: previousPage,
// //   //       history: newHistory,
// //   //     })
// //   //   }
// //   // },

// //   //   clearHistory: () => {
// //   //   set({
// //   //     currentPage: "home",
// //   //     previousPage: null,
// //   //     history: ["home"],
// //   //   })
// //   // },



// // }))














