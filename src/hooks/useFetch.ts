'use client'

import { useCallback, useEffect, useState } from "react"
import { characterApi } from "../lib/api/index"
import { Character } from "src/types/characters"

const useFetch = () => {
    const { getCharacters } = characterApi
    const [data, setData] = useState<Character[]>()
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    const fetchData = useCallback(async () => {
        try {
            setLoading(true)
            setError(null)

            const result = await getCharacters()
            setData(result.results)
        } catch (error) {
            setError(error instanceof Error ? error.message : 'An unknown error occured')
            setData(undefined)
        } finally {
            setLoading(false)
        }
    }, [getCharacters])

    const refetch = useCallback(() => {
        fetchData()
    }, [fetchData])
    
    useEffect(() => {        
        fetchData();
    }, [fetchData])

    return {
        data,
        loading,
        error,
        refetch
    }
}

export default useFetch