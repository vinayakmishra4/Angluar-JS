import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmployeeIdService {

  generateId(prefix: string = 'EMP'): string {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(1000 + Math.random() * 9000); // 4-digit random number
    return `${prefix}-${year}-${randomNum}`;
  }

  // Alternative: Standard UUID using built-in browser Crypto API
  generateUuid(): string {
    return crypto.randomUUID();
  }
}