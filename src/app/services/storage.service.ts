import { Injectable } from '@angular/core';
import { Filesystem, FilesystemDirectory, FilesystemEncoding } from '@capacitor/filesystem';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor() {}

  async set(key: string, data: any): Promise<void> {
    await Filesystem.writeFile({
      path: `${key}.json`,
      data: JSON.stringify(data),
      directory: FilesystemDirectory.Documents,
      encoding: FilesystemEncoding.UTF8
    });
  }

  async get(key: string): Promise<any | null> {
    try {
      const result = await Filesystem.readFile({
        path: `${key}.json`,
        directory: FilesystemDirectory.Documents,
        encoding: FilesystemEncoding.UTF8
      });

      return JSON.parse(result.data as string);

    } catch (e) {
      return null;
    }
  }

  async remove(key: string): Promise<void> {
    try {
      await Filesystem.deleteFile({
        path: `${key}.json`,
        directory: FilesystemDirectory.Documents
      });
    } catch {}
  }

  async exists(key: string): Promise<boolean> {
    try {
      await Filesystem.stat({
        path: `${key}.json`,
        directory: FilesystemDirectory.Documents
      });
      return true;
    } catch {
      return false;
    }
  }
}
