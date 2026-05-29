import { Component, inject, signal, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api';
import { Country } from '../../core/models/country';
import { HeroComponent } from '../../shared/components/hero/hero';
import { CardComponent } from '../../shared/components/card/card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, CardComponent],
  template: `
    <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 lg:p-8">
      <app-hero title="Listado de registros" [total]="totalItems()" [showStatus]="!loading()"></app-hero>

      <div class="border-2 border-slate-100 rounded-2xl p-6 bg-slate-50/50 relative mt-10 min-h-[50vh]">
        <span class="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white px-5 py-1.5 font-bold text-sm text-slate-600 border border-slate-200 rounded-full shadow-sm">
          Sección principal / Listado
        </span>
        
        @if (loading()) {
          <div class="flex flex-col items-center justify-center gap-5 py-24">
            <span class="loading loading-spinner loading-lg text-indigo-600"></span>
            <span class="text-indigo-800 font-semibold tracking-wide">Cargando datos...</span>
          </div>
        } @else {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
            @for (item of items(); track item.name.common) {
              <app-card [item]="item" [total]="totalItems()"></app-card>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class HomeComponent implements OnInit {
  private api = inject(ApiService);
  items = signal<Country[]>([]);
  totalItems = signal<number>(0);
  loading = signal<boolean>(true);

  ngOnInit() {
    this.api.getItems().subscribe(res => {
      this.items.set(res);
      this.totalItems.set(res.length);
      this.loading.set(false);
    });
  }
}