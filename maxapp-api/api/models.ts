import { z } from "zod";

// Usuário
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  created_at: string; // ISO date
}

export const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string().email(),
  role: z.enum(['admin', 'user']),
  created_at: z.string(),
});

// Venda
export interface Sale {
  id: string;
  user_id: string | null;
  product: string;
  value: number;
  status: string;
  sale_date: string; // ISO date
}

export const SaleSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid().nullable(),
  product: z.string(),
  value: z.number(),
  status: z.string(),
  sale_date: z.string(),
});

// Integração
export interface Integration {
  id: string;
  type: string; // ex: Hotmart, Eduzz, Kiwify
  status: string;
  created_at: string; // ISO date
  user_id: string | null;
}

export const IntegrationSchema = z.object({
  id: z.string().uuid(),
  type: z.string(),
  status: z.string(),
  created_at: z.string(),
  user_id: z.string().uuid().nullable(),
});

// Log
export interface Log {
  id: string;
  type: 'info' | 'error' | 'warning';
  message: string;
  created_at: string; // ISO date
  user_id?: string | null;
}

export const LogSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(['info', 'error', 'warning']),
  message: z.string(),
  created_at: z.string(),
  user_id: z.string().uuid().nullable().optional(),
}); 