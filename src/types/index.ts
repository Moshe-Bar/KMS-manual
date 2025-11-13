export interface User {
  id: string;
  email: string;
  name: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  name: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
}


export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  status: 'open' | 'closed' | 'pending';
  type: 'full-time' | 'part-time' | 'contract';
  postedDate: string;
  applicants: number;
}