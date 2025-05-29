import { Injectable } from '@nestjs/common';

@Injectable()
export class TokenStorageService {
  private tokens: Map<number, string> = new Map();

  setToken(storeId: number, accessToken: string) {
    console.log(`Storing token for store ID ${storeId}: ${accessToken}`);
    this.tokens.set(storeId, accessToken);
  }

  getToken(storeId: number): string | null {
    return this.tokens.get(storeId) || null;
  }

  hasToken(storeId: number): boolean {
    return this.tokens.has(storeId);
  }

  removeToken(storeId: number): boolean {
    return this.tokens.delete(storeId);
  }
}
