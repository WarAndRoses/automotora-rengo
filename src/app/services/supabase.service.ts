import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root',
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(
      'https://ykzrjcdxwbbveziqklpm.supabase.co', // URL de supabase
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlrenJqY2R4d2JidmV6aXFrbHBtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQ2OTM0MzksImV4cCI6MjA2MDI2OTQzOX0.8ANzTek31hralCtd-lRSV1gkjWtyAtweAnASF4OMYdo' ,
      {
        auth: {
          persistSession: false, 
        }
      }
    );
  }

  // Obtiene todos los autos
  async getCars() {
    const { data, error } = await this.supabase.from('Cars').select('*');
    if (error) throw error;
    return data;
  }

  // Obtiene autos destacados (ofertas)
  async getOfertas() {
    const { data, error } = await this.supabase
      .from('Cars')
      .select('*')
      .eq('ofertas', true);
    if (error) throw error;
    return data;
  }

  // Obtiene los modelos de autos para los filtros
  async getModelos() {
    const { data, error } = await this.supabase.from('Cars').select('modelo');
    if (error) throw error;

    // Filtrar modelos únicos
    const uniqueModelos = Array.from(new Set(data.map((item: any) => item.modelo)));
    return uniqueModelos.map((modelo) => ({ modelo }));
  }

  // Obtiene las marcas de autos
  async getMarcas() {
    const { data, error } = await this.supabase.from('Cars').select('marca');
    if (error) {
      console.error('Error al obtener marcas:', error);
      throw error;
    }


    const uniqueMarcas = Array.from(new Set(data.map((item: any) => item.marca)));
    return uniqueMarcas.map((marca) => ({ name: marca })); 
  }
}