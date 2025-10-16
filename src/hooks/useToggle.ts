import { useCallback, useState } from "react"

const useToggle = (initialValue = false) => {
    const [value, setValue] = useState(initialValue)

    const toggle = useCallback(() => setValue(v => !v), [])
    const setTrue = useCallback(() => setValue(true), [])
    const setFalse = useCallback(() => setValue(false), [])

    return [value, { toggle, setTrue, setFalse, setValue }]
}

export default useToggle

//usage: const [isModalOpen, { toggle: toggleModal, setTrue: openModal }] = useToggle()