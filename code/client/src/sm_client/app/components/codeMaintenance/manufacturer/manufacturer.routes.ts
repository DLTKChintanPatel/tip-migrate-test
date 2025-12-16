import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./manufacturer.component').then(m => m.Manufacturer),
    children: [
        {
            path: '',
            redirectTo: 'manufacturerquery',
            pathMatch: 'full'
        },
        {
            path: 'manufacturerquery',
            loadComponent: () => import('./manufacturerQuery/manufacturerQuery.component').then(m => m.ManufacturerQuery)
        },
        {
            path: 'manufacturerlist',
            loadComponent: () => import('./manufacturerList/manufacturerList.component').then(m => m.ManufacturerList)
        },
        {
            path: 'manufacturerformview',
            loadComponent: () => import('./manufacturerFormView/manufacturerFormView.component').then(m => m.ManufacturerFormView)
        }
    ]
}];
export const ManufacturerRoute = applyUnsavedChangesGuard(routes);
