export interface Department {
    id: number;
    name: string;
    employees_count: number;
}

export interface Interprise {
    id: number;
    name: string;
    departments: Department[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Handler = (value: any) => string;
