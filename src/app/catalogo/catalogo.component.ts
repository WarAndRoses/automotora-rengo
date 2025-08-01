import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-catalogo',
  imports: [CommonModule],
  templateUrl: './catalogo.component.html',
  styleUrl: './catalogo.component.css'
})


export class CatalogoComponent implements OnChanges {
  @Input() autos: any[] = [];
  showDescription: boolean[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['autos']) {
      this.showDescription = new Array(this.autos.length).fill(false);
    }
  }

  toggleDescription(index: number): void {
    this.showDescription[index] = !this.showDescription[index];
  }

  encodeURIComponent(text: string): string {
    return encodeURIComponent(text);
  }

  onImageClick(index: number): void {
    // Este método puede quedar vacío si solo es para el modal
    console.log('Imagen clickeada: ', index);
  }
}
