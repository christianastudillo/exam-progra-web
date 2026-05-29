import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, tap, of, map } from 'rxjs';
import { Country } from '../models/country';
import { ItemCacheService } from './item-cache';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private cache = inject(ItemCacheService);

  getItems(): Observable<Country[]> {
    return this.http.get<Country[]>('https://restcountries.com/v3.1/all?fields=name,capital,flags').pipe(
      delay(2000)
    );
  }

  getItemById(name: string): Observable<Country> {
    const cachedItem = this.cache.getById(name);
    if (cachedItem) {
      return of(cachedItem);
    }

    return this.http.get<Country[]>(`https://restcountries.com/v3.1/name/${name}?fields=name,flags,capital,maps,population`).pipe(
      delay(500),
      map((res: Country[]) => {
        if (res && res.length > 0) {
          return res[0];
        }
        throw new Error("Datos no encontrados");
      }),
      tap((countryObject: Country) => {
        this.cache.guardar(countryObject);
      })
    );
  }
}