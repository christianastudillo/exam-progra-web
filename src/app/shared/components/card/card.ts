import { Component, input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { Country } from '../../../core/models/country';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [DecimalPipe],
  template: `
    <div class="card w-full bg-white shadow-md border border-slate-200 hover:shadow-xl hover:-translate-y-1 hover:border-indigo-300 transition-all duration-300 rounded-2xl overflow-hidden">
      <figure class="cursor-pointer border-b border-slate-100 h-44 bg-slate-50 p-5" (click)="goToDetail()">
        <img [src]="item().flags.png" [alt]="item().flags.alt || item().name.common" class="h-full object-contain drop-shadow-lg" />
      </figure>
      <div class="p-5 flex flex-col gap-2">
        <h2 class="font-bold text-lg cursor-pointer text-slate-800 hover:text-indigo-600 flex items-center gap-2 transition-colors" (click)="goToDetail()">
          {{ item().name.common }}
          <svg class="w-4 h-4 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
        </h2>
        
        <div class="text-sm text-slate-500 space-y-1.5 mt-2">
          <p><span class="font-semibold text-slate-700">Capital:</span> {{ item().capital ? item().capital![0] : 'N/A' }}</p>
          @if(item().population) {
            <p><span class="font-semibold text-slate-700">Población:</span> {{ item().population | number }}</p>
          }
        </div>
      </div>
    </div>
  `
})
export class CardComponent {
  item = input.required<Country>();
  total = input.required<number>();
  private router = inject(Router);

  goToDetail() {
    this.router.navigate(['/details', this.item().name.common], {
      queryParams: { total: this.total() }
    });
  }
}