import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-white border-t-4 border-indigo-600 py-6 rounded-b-xl shadow-sm mt-8">
      <div class="container mx-auto text-center flex flex-col items-center">
        <div class="w-12 h-1.5 bg-indigo-500 rounded-full mb-3"></div>
        <p class="text-slate-500 text-sm font-semibold">Layout general (compartido) - FooterComponent</p>
      </div>
    </footer>
  `
})
export class FooterComponent {}