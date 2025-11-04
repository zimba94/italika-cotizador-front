import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { CotizacionService } from '../../services/cotizacion.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CotizacionListado } from '../../interfaces/CotizacionListado';

@Component({
  selector: 'app-cotizacion-lista',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule, MatProgressSpinnerModule],
  templateUrl: './cotizacion-lista.component.html',
  styleUrls: ['./cotizacion-lista.component.css']
})
export class CotizacionListaComponent implements OnInit {
  displayedColumns = [
    'fecha', 'cliente', 'telefono', 'modelo', 'version',
    'precioBase', 'costoTotal', 'enganche', 'meses', 'tasa'
  ];

  data: CotizacionListado[] = [];
  cargando = true;

  constructor(private service: CotizacionService) { }

  ngOnInit(): void {
    this.service.listarCotizaciones().subscribe({
      next: res => { this.data = res; this.cargando = false; },
      error: err => { console.error(err); this.cargando = false; }
    });
  }
}
