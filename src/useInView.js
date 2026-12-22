import { useEffect, useRef, useState } from "react";

// true while the element is on screen; with `once` it stays true after the first time
export function useInView(once = false) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (once && entry.isIntersecting) observer.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [once]);

  return [ref, visible];
}
