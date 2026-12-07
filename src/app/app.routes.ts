
import { Routes } from '@angular/router';


export const routes: Routes = [
    {
        path: 'components',
        loadComponent: () =>
            import('./topics/components/components')
                .then(m => m.ComponentsComponent)
    },
    {
        path:'templates',
        loadComponent: () =>
            import('./topics/templates/templates')
            .then(m => m.TemplatesComponent)
        
    }
];