// // src/components/sidebar/UserMenu.jsx
// import React, { useState } from "react";
// import { LuUser, LuPencil, LuTrash2 } from "react-icons/lu";
// import ProfileModal from "../modals/ProfileModal";
// import UpdateModal from "../modals/UpdateModal";
// import DeleteModal from "../modals/DeleteModal";

// const UserMenu = ({ onClose, navigate }) => {
//   const [modalType, setModalType] = useState(null);

//   const openModal = (type) => {
//     setModalType(type);
//   };

//   const closeModal = () => {
//     setModalType(null);
//     onClose();
//   };

//   return (
//     <div className="absolute left-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-50 animate-fade-in-down">
//       <button
//         onClick={() => openModal("profile")}
//         className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition"
//       >
//         <LuUser /> Profile
//       </button>
//       <button
//         onClick={() => openModal("update")}
//         className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition"
//       >
//         <LuPencil /> Update
//       </button>
//       <button
//         onClick={() => openModal("delete")}
//         className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-500/20 transition"
//       >
//         <LuTrash2 /> Delete
//       </button>

//       {modalType === "profile" && <ProfileModal onClose={closeModal} />}
//       {modalType === "update" && <UpdateModal onClose={closeModal} />}
//       {modalType === "delete" && <DeleteModal onClose={closeModal} navigate={navigate} />}
//     </div>
//   );
// };

// export default UserMenu;


import React from "react";
import { LuUser, LuPencil, LuTrash2 } from "react-icons/lu";

// We remove the local modal state and imports because the Dashboard handles the pages now
const UserMenu = ({ onOpenProfile, onOpenUpdate, onOpenDelete, onClose }) => {
  return (
    <div className="absolute left-0 mt-2 w-56 bg-neutral-900 border border-white/10 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
      
      {/* 1. PROFILE: Triggers Dashboard setActivePage("profile") */}
      <button
        onClick={() => {
          onOpenProfile(); // Crucial: Calls Dashboard's handleShowProfile
          onClose();       // Closes the sidebar dropdown
        }}
        className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-gray-300 hover:bg-rose-600/20 hover:text-white transition-all border-b border-white/5"
      >
        <LuUser className="text-rose-600" /> View_Bio_Archive
      </button>



      {/* 3. DELETE: Triggers Dashboard setShowDeleteModal(true) */}
      <button
        onClick={() => {
          onOpenDelete();
          onClose();
        }}
        className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-500/10 transition-all"
      >
        <LuTrash2 /> Terminate_Protocol
      </button>
    </div>
  );
};

export default UserMenu;