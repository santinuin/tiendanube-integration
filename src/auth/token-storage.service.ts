import { Injectable } from '@nestjs/common';

@Injectable()
export class TokenStorageService {
  private tokens: Map<string, string> = new Map();

  setToken(storeId: string, accessToken: string) {
    this.tokens.set(storeId, accessToken);
  }

  getToken(storeId: string): string | null {
    return this.tokens.get(storeId) || null;
  }

  hasToken(storeId: string): boolean {
    return this.tokens.has(storeId);
  }

  removeToken(storeId: string): boolean {
    return this.tokens.delete(storeId);
  }
}
