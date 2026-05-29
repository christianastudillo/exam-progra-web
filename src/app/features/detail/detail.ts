import { Component, inject, signal, OnInit, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common'; 
import { ApiService } from '../../core/services/api';
import { Country } from '../../core/models/country';
import { HeroComponent } from '../../shared/components/hero/hero';
import { CardComponent } from '../../shared/components/card/card';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [HeroComponent, RouterLink, CardComponent, DecimalPipe], 
  template: `
    <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 lg:p-8 pb-12">
      <app-hero title="Detalle del registro" [total]="totalQuery"></app-hero>

      @if (loading()) {
        <div class="flex justify-center mt-24"><span class="loading loading-spinner loading-lg text-indigo-600"></span></div>
      } @else if (item()) {
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start mt-10">
          
          <div class="flex flex-col gap-6">
             <div class="border-2 border-slate-100 p-6 rounded-2xl bg-slate-50 flex flex-col items-center relative shadow-inner">
                <span class="absolute -top-3.5 bg-white px-4 py-1.5 font-bold text-xs text-slate-500 uppercase tracking-widest border border-slate-200 rounded-full shadow-sm">Card reutilizada</span>
                <div class="w-full mt-4"><app-card [item]="item()!" [total]="totalQuery || 0"></app-card></div>
             </div>
             <a routerLink="/" class="px-4 py-3 bg-white border-2 border-indigo-600 text-indigo-700 font-bold rounded-xl text-center hover:bg-indigo-50 hover:shadow-md transition-all">← Regresar a Home</a>
          </div>

          <div class="lg:col-span-2 border-2 border-slate-100 rounded-2xl bg-white p-8 lg:p-10 relative shadow-sm">
            <span class="absolute -top-3.5 left-8 bg-indigo-600 text-white px-4 py-1.5 font-bold text-xs uppercase tracking-widest rounded-full shadow-md">Información ampliada</span>
            
            <div class="flex flex-col gap-6 mt-4">
              <div class="flex items-end justify-between border-b-2 border-dotted border-slate-200 pb-2">
                <span class="font-semibold text-slate-500">ID (Nombre)</span>
                <span class="text-slate-900 font-bold text-lg">{{ item()?.name?.common }}</span>
              </div>
              <div class="flex items-end justify-between border-b-2 border-dotted border-slate-200 pb-2">
                <span class="font-semibold text-slate-500">Nombre Oficial</span>
                <span class="text-slate-800 font-medium">{{ item()?.name?.official }}</span>
              </div>
              <div class="flex items-end justify-between border-b-2 border-dotted border-slate-200 pb-2">
                <span class="font-semibold text-slate-500">Capital</span>
                <span class="text-slate-800 font-medium">{{ item()?.capital?.[0] || 'N/A' }}</span>
              </div>
              <div class="flex items-end justify-between border-b-2 border-dotted border-slate-200 pb-2">
                <span class="font-semibold text-slate-500">Población</span>
                <span class="text-slate-800 font-medium">{{ item()?.population | number }} hab.</span>
              </div>
              <div class="flex items-end justify-between border-b-2 border-dotted border-slate-200 pb-2">
                <span class="font-semibold text-slate-500">Mapas</span>
                <a [href]="item()?.maps?.googleMaps" target="_blank" class="text-indigo-600 hover:text-indigo-800 hover:underline font-bold transition-colors">Ver en Google Maps</a>
              </div>
            </div>
            
            <div class="mt-14 flex justify-end">
               <div class="border border-indigo-200 bg-indigo-50/50 rounded-xl p-5 inline-flex flex-col items-center shadow-sm relative">
                  <span class="font-bold text-sm text-indigo-800 mb-3 flex items-center gap-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
                    localStorage
                  </span>
                  <div class="bg-white border border-indigo-200 rounded-lg px-4 py-2.5 text-sm text-slate-700 font-mono shadow-sm font-medium">
                    item-cache-{{ item()?.name?.common }}
                  </div>
                  <span class="text-[11px] text-slate-500 mt-2.5 font-semibold uppercase tracking-wide">Guardado por clave individual</span>
               </div>
            </div>

          </div>
        </div>
      }
    </div>
  `
})
export class DetailComponent implements OnInit {
  @Input() id!: string; 
  @Input('total') totalQuery?: number; 
  private api = inject(ApiService);
  
  item = signal<Country | null>(null);
  loading = signal<boolean>(true);

  ngOnInit() {
    this.api.getItemById(this.id).subscribe({
      next: (country: Country) => {
        this.item.set(country); 
        this.loading.set(false);
      },
      error: () => {
        this.item.set(null);
        this.loading.set(false);
      }
    });
  }
}