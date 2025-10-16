'use client'

import { ChangeEvent, useState } from "react"

export interface FormValues {
    [key: string]: string | number | boolean
}

export interface UseFormParams<T> {
    initialValues: T
    onSubmit: (values: T) => void | Promise<void>
}

const useForm = <T extends FormValues>(initialValues: T, onSubmit: (values: T) => void | Promise<void>) => {
    const [values, setValues] = useState(initialValues)

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target        
        setValues(prevValues => ({
            ...prevValues,
            [name]: value
        }))       
    }

    const handleSubmit = (event: any) => {
        event.preventDefault()
        onSubmit?.(values)
    }

    const resetFrom = () => {
        setValues(initialValues)
    }

    return {
        values,
        handleChange,
        handleSubmit,
        resetFrom
    }

}

export default useForm