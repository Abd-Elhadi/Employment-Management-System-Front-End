export interface Department {
    id?: number;
    name: string;
    location?: string;
    annualBudget?: number;
}

export interface Employee {
    id?: number;
    fullName: string;
    title?: string;
    hireDate?: string; // ISO date string
    salary?: number; // monetary value as number
    department?: Department | number; // on create use dept id or object
    departmentId?: number; // helpful
    // projects via association (optional)
}

export interface Project {
    id?: number;
    name: string;
    description?: string;
    startDate?: string;
    endDate?: string;
    budget?: number;
    status?: string;
    // clients optional
}

export interface Client {
    id?: number;
    name: string;
    industry?: string;
    contactName?: string;
    contactPhone?: string;
    contactEmail?: string;
}

export interface AuthRequest {
    username: string;
    password: string;
}

export interface AuthResponse {
    token: string;
}
