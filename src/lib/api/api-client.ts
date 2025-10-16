import { ApiError } from "next/dist/server/api-utils"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL_STAR_WARS || 'https://api.example.com'

class ApiClient {
    private baseURL: string
    private defaultHeaders: Record<string, string>

    constructor(baseURL: string) {
        this.baseURL = baseURL
        this.defaultHeaders = {
            'Content-Type': 'application/json'
        }
    }

    private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
        const url = `${this.baseURL}${endpoint}`

        const config: RequestInit = {
            headers: {
                // ...this.defaultHeaders,
                ...options.headers,
            },   
            ...options
        }

        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('authToken')
            if (token) {
                config.headers = {
                    ...config.headers,
                    Authorization: `Bearer ${token}`
                }
            }
        }

        try {
            const response = await fetch(url, config)
            
            if(!response.ok) {
                throw {
                    message: `HTTP error! status: ${response.status}`,
                    status: response.status,
                } as unknown as ApiError
            }

            return await response.json()
        } catch (error) {
            console.error('API request failed', error)
            throw error
        }
    }

    // GET Request
    async get<T>(endpoint: string): Promise<T> {
        return this.request<T>(endpoint, { method: 'GET' })
    }

    // POST request
    async post<T>(endpoint: string, data?: any): Promise<T> {
        return this.request<T>(endpoint, {
            method: 'POST',
            body: data ? JSON.stringify(data) : undefined
        })
    }

    // PUT request
    async put<T>(endpoint: string, data?: any): Promise<T> {
        return this.request(endpoint, {
            method: 'PUT',
            body: data ? JSON.stringify(data) : undefined
        })
    }

    async delete<T>(endpoint: string): Promise<T> {
        return this.request<T>(endpoint, { method: 'DELETE' })
    }
}

export const apiClient = new ApiClient(API_BASE_URL)