
import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-carrusel',
  imports: [CommonModule],
  templateUrl: './carrusel.component.html',
  styleUrl: './carrusel.component.css'
})


export class CarruselComponent implements OnInit, OnDestroy {
  @Input() autosDestacados: any[] = [];
  autosVisibles: any[] = [];
  currentIndex: number = 0;
  intervalId: any;

  ngOnInit(): void {
    this.autosVisibles = this.getAutosVisibles();
    this.intervalId = setInterval(() => this.siguiente(), 3000);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  getAutosVisibles(): any[] {
    const total = this.autosDestacados.length;
    if (total === 0) return [];
    const indices = [
      this.currentIndex % total,
      (this.currentIndex + 1) % total,
      (this.currentIndex + 2) % total
    ];
    return indices.map(i => this.autosDestacados[i]);
  }

  siguiente() {
    if (this.autosDestacados.length === 0) return;
    this.currentIndex = (this.currentIndex + 1) % this.autosDestacados.length;
    this.autosVisibles = this.getAutosVisibles();
  }
}
