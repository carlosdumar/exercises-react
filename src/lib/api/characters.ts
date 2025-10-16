import { CharactersDetails } from "src/types/characters"
import { apiClient } from "./api-client"

// export const getCharacters = async (): Promise<CharactersDetails[] | undefined> => {
//     try {
//         const response = await fetch('https://akabab.github.io/starwars-api/api/all.json')
//         if (!response.ok) {
//             throw new Error(`Failed to fetch characters...${response.status} ${response.statusText}`)
//         }

//         return response.json()
        
//     } catch (error) {
//         console.error('Error fetching Star Wars characters:', error)
//         throw error
//     }
//}

export const characterApi = {
    getCharacters: (): Promise<CharactersDetails> => {
        return apiClient.get<CharactersDetails>('people')
    },
    
    getCharactersById: (id: string): Promise<CharactersDetails> => {
        return apiClient.get<CharactersDetails>(`/id/${id}.json`)
    }
}