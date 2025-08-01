import { Component, OnInit, OnDestroy } from '@angular/core';
import { SupabaseService } from '../services/supabase.service';
import { FooterComponent } from "../footer/footer.component";
import { CarruselComponent } from '../carrusel/carrusel.component';
import { BuscadorComponent } from '../buscador/buscador.component';
import { CatalogoComponent } from '../catalogo/catalogo.component';
import { HeaderComponent } from '../header/header.component';
import { InfoComponent } from "../info/info.component";


@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css'],
  imports: [FooterComponent, CarruselComponent, BuscadorComponent, CatalogoComponent, HeaderComponent, InfoComponent]
})
export class MainComponent implements OnInit, OnDestroy {
buscarAutos($event: Event) {
throw new Error('Method not implemented.');
}
  autosDestacados: any[] = [];
  autosVisibles: any[] = [];
  cars: any[] = [];
  autosFiltrados: any[] = [];
  marcas: any[] = [];

  selectedMarca: any = null;
  currentIndex = 0;
  intervalId: any;

  constructor(private supabaseService: SupabaseService) {}

  ngOnInit(): void {
    this.cargarOfertas();
    this.obtenerCars();
    this.obtenerMarcas();
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  async cargarOfertas() {
    try {
      this.autosDestacados = await this.supabaseService.getOfertas();
      this.autosVisibles = this.getAutosVisibles();
      this.intervalId = setInterval(() => this.siguiente(), 4000);
    } catch (error) {
      console.error('Error al cargar ofertas:', error);
    }
  }

  getAutosVisibles(): any[] {
    const total = this.autosDestacados.length;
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

  async obtenerCars() {
    try {
      this.cars = await this.supabaseService.getCars();
      this.autosFiltrados = [...this.cars];
    } catch (error) {
      console.error('Error al obtener autos:', error);
    }
  }

  async obtenerMarcas() {
    try {
      this.marcas = await this.supabaseService.getMarcas();
    } catch (error) {
      console.error('Error al obtener marcas:', error);
    }
  }

  // Recibe filtros desde <app-filtro-autos>
  onAplicarFiltros(filtro: { marca: any }) {
    const marca = filtro.marca;
    this.selectedMarca = marca;
    this.autosFiltrados = this.cars.filter(car => {
      const coincideMarca = marca ? car.marca === marca.name : true;
      return coincideMarca;
    });
  }

  // Resetea filtros desde <app-filtro-autos>
  onLimpiarFiltros() {
    this.selectedMarca = null;
    this.autosFiltrados = [...this.cars];
  }
}
