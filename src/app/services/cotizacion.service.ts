import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CotizacionListado } from '../interfaces/CotizacionListado';

@Injectable({ providedIn: 'root' })
export class CotizacionService {
  private apiUrl = 'http://localhost:8080/api/cotizaciones';

  constructor(private http: HttpClient) { }

  crearCotizacion(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  // obtenerCotizaciones(): Observable<any[]> {
  //   return this.http.get<any[]>(this.apiUrl);
  // }

  listarCotizaciones(): Observable<CotizacionListado[]> {
    return this.http.get<CotizacionListado[]>(this.apiUrl);
  }

  obtenerCotizacion(id: number): Observable<CotizacionListado> {
    return this.http.get<CotizacionListado>(`${this.apiUrl}/${id}`);
  }
}
