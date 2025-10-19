import React from "react";
import { ModeToggle } from "@/components/mode-toogle";

const Header = () => {
  return (
    <header className="border-b">
      <div className="mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl  font-header">MoviesApp</h1>
        <ModeToggle />
      </div>
    </header>
  );
};

export default Header;
