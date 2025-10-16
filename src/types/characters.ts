export interface Character {
    uid: string,
    name: string,
    url: string,
}

export interface CharactersDetails {
    message: string,
    total_records: number,
    total_pages: number,
    previous: any,
    next: string,
    results: Character[],    
}

export interface ApiError {
    message: string;
    status?: number;
}