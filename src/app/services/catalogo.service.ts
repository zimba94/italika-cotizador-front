import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Modelo { id: number; nombre: string; }
export interface Version { id: number; nombre: string; precioBase: number; modeloId: number; }

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private base = 'http://localhost:8080/api/catalogos';

  constructor(private http: HttpClient) { }

  listarModelos(): Observable<Modelo[]> {
    return this.http.get<Modelo[]>(`${this.base}/modelos`);
  }

  listarVersionesPorModelo(modeloId: number): Observable<Version[]> {
    return this.http.get<Version[]>(`${this.base}/modelos/${modeloId}/versiones`);
  }

  obtenerVersion(versionId: number): Observable<Version> {
    return this.http.get<Version>(`${this.base}/versiones/${versionId}`);
  }
}
