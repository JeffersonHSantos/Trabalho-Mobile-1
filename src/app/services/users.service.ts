import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private STORAGE_KEY = 'usuarios';
  private SEED_PATH = '/assets/json/usuarios.json';

  constructor(private storage: StorageService) {}

  /**
   * Copia o usuarios.json para o Filesystem
   * SOMENTE se ainda não existir
   */
  async loadSeedIfEmpty(): Promise<void> {
    const exists = await this.storage.exists(this.STORAGE_KEY);

    if (!exists) {
      console.log('📁 Copiando usuarios.json para o Filesystem...');

      const response = await fetch(this.SEED_PATH);
      const seed = await response.json();

      await this.storage.set(this.STORAGE_KEY, seed);
    }
  }

  async getAll(): Promise<any[]> {
    await this.loadSeedIfEmpty();
    return await this.storage.get(this.STORAGE_KEY) || [];
  }

  async getById(id: number): Promise<any> {
    const all = await this.getAll();
    return all.find(u => u.id === id);
  }

  async updateUser(updated: any): Promise<void> {
    const all = await this.getAll();
    const newList = all.map(u => u.id === updated.id ? updated : u);
    await this.storage.set(this.STORAGE_KEY, newList);
  }
}
