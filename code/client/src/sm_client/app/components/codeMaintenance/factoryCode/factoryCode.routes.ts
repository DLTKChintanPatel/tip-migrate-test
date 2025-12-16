import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./factoryCode.component').then(m => m.FactoryCode),
        children: [
            {
                path: '',
                redirectTo: 'factorycodequery',
                pathMatch: 'full'
            },
            {
                path: 'factorycodequery',
                loadComponent: () => import('./factoryCodeQuery/factoryCodeQuery.component').then(m => m.FactoryCodeQuery)
            },
            {
                path: 'factorycodelist',
                loadComponent: () => import('./factoryCodeList/factoryCodeList.component').then(m => m.FactoryCodeList)
            },
            {
                path: 'factorycodeformview',
                loadComponent: () => import('./factoryCodeFormView/factoryCodeFormView.component').then(m => m.FactoryCodeFormView)
            }
        ]
    }
];

export const FactoryCodeRoutes = applyUnsavedChangesGuard(routes);
