
import { Routes } from '@angular/router';
import { ComponentsComponent } from './topics/components/components';


export const routes: Routes = [
{
path: 'components',
loadComponent: () =>
import('./topics/components/components')
.then(m => m.ComponentsComponent)
}
];