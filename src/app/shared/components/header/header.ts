import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="bg-white border-b-4 border-indigo-600 shadow-sm px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 rounded-t-xl">
      <div class="flex-1 flex flex-col items-center md:items-start">
        <a routerLink="/" class="text-2xl font-extrabold text-indigo-900 hover:text-indigo-700 transition-colors">EVALUACIÓN </a>
        <span class="text-sm text-slate-500 font-medium">Programación y Plataformas Web</span>
      </div>
      
      <div class="flex-none text-center md:text-right flex flex-col md:mr-6 md:border-r border-slate-200 md:pr-6">
        <span class="font-bold text-slate-800">Christian Ismael Astudillo Vasquez</span>
        <span class="text-xs text-slate-500 uppercase tracking-widest font-semibold">Computación</span>
      </div>
      
      <div class="flex-none">
        <a href="https://github.com/christianastudillo/exam-progra-web" target="_blank" class="px-5 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg">GitHub</a>
      </div>
    </header>
  `
})
export class HeaderComponent {}