import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

export type Status = 'agendado' | 'atendido' | 'transferido' | 'cancelado';

@Injectable({
  providedIn: 'root'
})
export class AgendaService {

  private STORAGE_KEY = 'agenda';

  constructor(private storage: StorageService) {}

  async getAll(): Promise<any[]> {
    return await this.storage.get(this.STORAGE_KEY) || [];
  }

  async create(item: any): Promise<void> {
    const list = await this.getAll();

    item.id = list.length > 0 ? list[list.length - 1].id + 1 : 1;
    list.push(item);

    await this.storage.set(this.STORAGE_KEY, list);
  }

  async changeStatus(id: number, status: Status): Promise<void> {
    const list = await this.getAll();

    const updated = list.map(a =>
      a.id === id ? { ...a, status } : a
    );

    await this.storage.set(this.STORAGE_KEY, updated);
  }
}
