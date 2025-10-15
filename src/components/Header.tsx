import React from "react";
import { ModeToggle } from "./mode-toogle";

const Header = () => {
  return (
    <div className="bg-background text-foreground">
      <ModeToggle />
      <p>Just text</p>
    </div>
  );
};

export default Header;
