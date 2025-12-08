import { Routes } from "@angular/router";

export const FactoryCodeRoutes: Routes = [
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
