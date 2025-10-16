import { useEffect, useRef, useState } from "react"

const useHover = () => {
    const [hovering, setHovering] = useState<boolean>(false)
    const ref = useRef(null)

    const handleMouseOver = () => setHovering(true)
    const handleMouseOut = () => setHovering(false)

    useEffect(() => {
        const node = ref.current
        if (node) {
            node.addEventListener("mouseover", handleMouseOver)
            node.addEventListener("mouseout", handleMouseOut)

            return () => {
                node.removeListener("mouseover", handleMouseOver)
                node.removeListener("mouseout", handleMouseOut)
            }
        }
    }, [])

    return [ref, hovering]
}

export default useHover