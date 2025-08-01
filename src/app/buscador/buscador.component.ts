import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-buscador',
  templateUrl: './buscador.component.html',
  styleUrls: ['./buscador.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class BuscadorComponent {
  @Input() marcas: any[] = [];
  @Input() selectedMarca: any = null;

  @Output() aplicarFiltros = new EventEmitter<{ marca: any }>();
  @Output() limpiarFiltros = new EventEmitter<void>();

  onAplicarFiltros() {
    this.aplicarFiltros.emit({ marca: this.selectedMarca });
  }

  onLimpiarFiltros() {
    this.limpiarFiltros.emit();
  }
}
