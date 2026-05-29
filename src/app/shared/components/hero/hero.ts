import { Component, input } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <div class="bg-indigo-50 border border-indigo-100 rounded-xl p-6 mb-8 flex items-center gap-6 shadow-sm">
      <div class="w-20 h-20 bg-white rounded-xl border border-indigo-200 flex items-center justify-center text-indigo-500 shadow-sm">
        <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
      </div>
      <div>
        <h1 class="text-2xl font-bold text-slate-800">{{ title() }}</h1>
        <p class="text-slate-600 mt-1 text-sm font-medium">
          @if (total() !== undefined && total() !== null && !isNaN(total()!)) {
            Total de registros: {{ total() }}
          } @else {
            <span class="text-rose-600 font-bold flex items-center gap-1">
              ⚠ ERROR EN TOTAL
            </span>
          }
        </p>
        @if (showStatus()) {
          <p class="text-indigo-600 text-xs mt-1.5 uppercase tracking-widest font-bold">Estado: Cargado</p>
        }
      </div>
    </div>
  `
})
export class HeroComponent {
  title = input.required<string>();
  total = input<number>();
  showStatus = input<boolean>(false);
  isNaN = Number.isNaN;
}