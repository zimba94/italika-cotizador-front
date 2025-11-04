import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CotizacionService } from '../../services/cotizacion.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CatalogoService, Modelo, Version } from '../../services/catalogo.service';

@Component({
  selector: 'app-cotizacion-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatSnackBarModule
  ],
  templateUrl: './cotizacion-form.component.html',
  styleUrls: ['./cotizacion-form.component.css']
})
export class CotizacionFormComponent {

  modelos: Modelo[] = [];
  versiones: Version[] = [];

  cotizacion = {
    modeloId: null as number | null,
    versionId: null as number | null,
    nombreCliente: '',
    telefonoCliente: '',
    correoCliente: '',
    gastosAdministrativos: 1500,
    costoAccesorios: 0,
    costoSeguro: 1200,
    precioBasePersonalizado: null,
    enganche: null,
    mesesFinanciamiento: 36,

  };


  precioVersionSeleccionada: number | null = null;

  resultado: any = null;

  constructor(
    private cotizacionService: CotizacionService,
    private catalogoService: CatalogoService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.catalogoService.listarModelos().subscribe({
      next: data => this.modelos = data,
      error: err => console.error(err)
    });
  }

  onChangeModelo(modeloId: number) {
    this.cotizacion.versionId = null;
    this.precioVersionSeleccionada = null;
    if (!modeloId) { this.versiones = []; return; }

    this.catalogoService.listarVersionesPorModelo(modeloId).subscribe({
      next: data => this.versiones = data,
      error: err => console.error(err)
    });
  }

  onChangeVersion(versionId: number) {
    if (!versionId) { this.precioVersionSeleccionada = null; return; }
    const v = this.versiones.find(x => x.id === +versionId);
    this.precioVersionSeleccionada = v ? v.precioBase : null;
  }

  generarCotizacion() {
    this.cotizacionService.crearCotizacion(this.cotizacion).subscribe({
      next: res => {
        this.resultado = res;
        this.snackBar.open('Cotización generada con éxito', 'OK', {
          duration: 3000
        });
      },
      error: err => {
        console.error(err);
        this.snackBar.open('Error al generar cotización', 'Cerrar', {
          duration: 4000
        });
      }
    });
  }
}
