import { Component, OnInit, inject, signal } from '@angular/core';

import { Contacto } from '../models/contacto';
import { ContactosService } from '../services/contactos-service';

type EstadoCarga = 'cargando' | 'listo' | 'error';

@Component({
  selector: 'app-contactos',
  templateUrl: './contactos.html',
  styleUrl: './contactos.css'
})
export class Contactos implements OnInit {
  private readonly servicio = inject(ContactosService);

  protected readonly contactos = signal<Contacto[]>([]);
  protected readonly estado = signal<EstadoCarga>('cargando');
  protected readonly mensajeError = signal<string>('');

  ngOnInit(): void {
    this.cargarContactos();
  }

  protected reintentar(): void {
    this.cargarContactos();
  }

  private cargarContactos(): void {
    this.estado.set('cargando');
    this.mensajeError.set('');

    this.servicio.listarContactos().subscribe({
      next: lista => {
        this.contactos.set(lista);
        this.estado.set('listo');
      },
      error: err => {
        this.mensajeError.set(this.describirError(err));
        this.estado.set('error');
      }
    });
  }

  private describirError(err: unknown): string {
    const httpError = err as { status?: number; message?: string };
    if (httpError.status === 401) {
      return 'La API Key es invalida o no fue enviada.';
    }
    if (httpError.status === 0) {
      return 'No se pudo conectar con la API. Verifique que el servicio .NET este corriendo en http://localhost:5103.';
    }
    return httpError.message ?? 'Error desconocido al consultar la API.';
  }
}
