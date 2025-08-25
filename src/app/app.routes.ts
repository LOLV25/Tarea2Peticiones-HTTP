import { Routes } from '@angular/router';
import { PersonajesLista } from './componentes/personajes-lista/personajes-lista';

export const routes: Routes = [
  { path: '', component: PersonajesLista},
  { path: '**', redirectTo: '' }
];
