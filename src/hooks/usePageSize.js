import { useEffect, useState } from "react";

const getDevice = () => {
  if (window.innerWidth < 744) return "mobile";
  if (window.innerWidth < 1200) return "tablet";
  return "desktop";
};

function usePageSize(sizes) {
  const [device, setDevice] = useState(getDevice);

  useEffect(() => {
    const handleResize = () => setDevice(getDevice());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return sizes[device];
}

export default usePageSize;
