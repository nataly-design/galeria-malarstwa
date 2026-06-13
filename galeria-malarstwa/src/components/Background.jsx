import SplashCursor from "./SplashCursor";

function Background() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
      }}
    >
      {" "}
      <SplashCursor />
    </div>
  );
}

export default Background;
