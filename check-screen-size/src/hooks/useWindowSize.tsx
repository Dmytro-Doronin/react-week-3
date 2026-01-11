import {useDebugValue, useEffect, useState} from "react";

export function useWindowSize(label = "window") {
    const getSize = () => ({
        width: window.innerWidth,
        height: window.innerHeight,
    });

    const [size, setSize] = useState(getSize);

    useEffect(() => {
        const onResize = () => setSize(getSize());

        window.addEventListener("resize", onResize);
        return () => {
            window.removeEventListener("resize", onResize);
        }
    }, []);

    useDebugValue(`${label}: ${size.width}×${size.height}`);

    return size;
}