// src/common/types/authenticated-request.type.ts
import { Request } from 'express';

export interface AuthenticatedRequest extends Request {
  user: {
    tenant_id: string;
    email: string;
    name?: string;
    [key: string]: any; // optional — allows extra fields if needed
  };
}
