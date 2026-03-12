import { Component } from "./etheral-shadow";
import { CSSProperties } from "react";

interface DemoOneProps {
  isBackground?: boolean;
}

const DemoOne = ({ isBackground = false }: DemoOneProps) => {
  if (isBackground) {
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      >
        <Component
          color="rgba(128, 128, 128, 1)"
          animation={{ scale: 100, speed: 90 }}
          noise={{ opacity: 1, scale: 1.2 }}
          sizing="stretch"
        />
      </div>
    );
  }

  return (
    <div className="flex w-full h-screen justify-center items-center">
      <Component
        color="rgba(128, 128, 128, 1)"
        animation={{ scale: 100, speed: 90 }}
        noise={{ opacity: 1, scale: 1.2 }}
        sizing="stretch"
      />
    </div>
  );
};

export { DemoOne };