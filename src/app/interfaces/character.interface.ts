export interface Character {
    id: number;
    name: string;
    ki: string;
    maxKi: string;
    race: string;
    gender: string;
    description?: string;
    image: string;
}

export interface ApiResponse {
    items: Character[];
    meta: {
        totalItems: number;
        itemCount: number;
        itemsPerPage: number;
        totalPages: number;
        currentPage: number;
    };
    links: {
        first?: string;
        previous?: string;
        next?: string;
        last?: string;
    };
}