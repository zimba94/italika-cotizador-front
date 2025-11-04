import { Routes } from '@angular/router';

import { CotizacionFormComponent } from './components/cotizacion-form/cotizacion-form.component';
import { CotizacionListaComponent } from './components/cotizacion-lista/cotizacion-lista.component';

export const routes: Routes = [
    { path: '', redirectTo: 'formulario', pathMatch: 'full' },
    { path: 'formulario', component: CotizacionFormComponent },
    { path: 'lista', component: CotizacionListaComponent }
];