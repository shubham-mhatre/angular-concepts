
import { Routes } from '@angular/router';


export const routes: Routes = [
    {
        path: 'components',
        loadComponent: () =>
            import('./topics/components/components')
                .then(m => m.ComponentsComponent)
    },
    {
        path: 'templates',
        loadComponent: () =>
            import('./topics/templates/templates')
                .then(m => m.TemplatesComponent)

    },
    {
        path: 'interpolation',
        loadComponent: () =>
            import('./topics/data-binding/interpolation/interpolation')
                .then(m => m.InterpolationComponent)
    },
    {
        path: 'property-binding',
        loadComponent: () =>
            import('./topics/data-binding/property-binding/property-binding')
                .then(m => m.PropertyBindingComponent)
    }
];