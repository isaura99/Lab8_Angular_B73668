import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Contacto } from '../models/contacto';

@Injectable({ providedIn: 'root' })
export class ContactosService {
  private static readonly NombreHeaderApiKey = 'X-Api-Key';
  private static readonly RutaContactos = '/contactos';

  private readonly http = inject(HttpClient);

  listarContactos(): Observable<Contacto[]> {
    return this.http.get<Contacto[]>(this.urlContactos(), {
      headers: this.headersConApiKey()
    });
  }

  private urlContactos(): string {
    return `${environment.apiBaseUrl}${ContactosService.RutaContactos}`;
  }

  private headersConApiKey(): HttpHeaders {
    return new HttpHeaders({
      [ContactosService.NombreHeaderApiKey]: environment.apiKey
    });
  }
}
