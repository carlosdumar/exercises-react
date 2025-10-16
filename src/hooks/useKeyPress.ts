import { useEffect, useState } from "react";

const useKeyPress = ({ targetKey }: { targetKey: string }) => {
  const [keyPressed, setKeyPressed] = useState<boolean>(false);

  useEffect(() => {
    function handleDown({ key }) {
      if (key === targetKey) {
        setKeyPressed(true);
      }
    }

    function handleUp({ key }) {
      if (key === targetKey) {
        setKeyPressed(false);
      }
    }
    window.addEventListener("keydown", handleDown);
    window.addEventListener("keyup", handleUp);

    return () => {
      window.removeEventListener("keydown", handleDown);
      window.removeEventListener("keyup", handleUp);
    };
  }, [targetKey]);

  return keyPressed
};

export default useKeyPress
