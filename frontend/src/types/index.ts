export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Project {
  id: number;
  name: string;
  ownerId: number;
  clientId: number;
  totalHours: number;
  isActive: boolean;
}
