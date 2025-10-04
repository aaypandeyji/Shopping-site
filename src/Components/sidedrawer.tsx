import React from "react";
import { IoClose } from "react-icons/io5";

type SideDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  position?: "left" | "right";
  children: React.ReactNode;
};

const SideDrawer: React.FC<SideDrawerProps> = ({
  isOpen,
  onClose,
  position = "right",
  children,
}) => {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 z-40 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 h-full w-[500px] bg-white shadow-lg transition-transform duration-300 ease-in-out z-50
          ${position === "right" ? "right-0" : "left-0"}
          ${isOpen ? "translate-x-0" : position === "right" ? "translate-x-full" : "-translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold text-black">Your Cart</h2>
          <button onClick={onClose}>
            <IoClose className="w-6 h-6 text-black" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto text-black">{children}</div>
      </div>
    </>
  );
};

export default SideDrawer;
