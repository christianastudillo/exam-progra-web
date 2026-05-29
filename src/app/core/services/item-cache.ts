import { Injectable } from '@angular/core';
import { Country } from '../models/country';

@Injectable({ providedIn: 'root' })
export class ItemCacheService {
  guardar(item: Country): void {
    try {
      localStorage.setItem(`item-cache-${item.name.common}`, JSON.stringify(item));
    } catch (e) {}
  }

  getById(name: string): Country | null {
    try {
      const data = localStorage.getItem(`item-cache-${name}`);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  }
}