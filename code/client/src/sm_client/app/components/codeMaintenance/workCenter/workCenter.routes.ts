import { Routes } from '@angular/router';

export const WorkCenterRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./workCenter.component').then(m => m.WorkCenter),
        children: [
            {
                path: '',
                redirectTo: 'workcenterquery',
                pathMatch: 'full'
            },
            {
                path: 'workcenterquery',
                loadComponent: () => import('./workCenterQuery/workCenterQuery.component').then(m => m.WorkCenterQuery)
            },
            {
                path: 'workcenterlist',
                loadComponent: () => import('./workCenterList/workCenterList.component').then(m => m.WorkCenterList)
            },
            {
                path: 'workcenterformview',
                loadComponent: () => import('./workCenterFormView/workCenterFormView.component').then(m => m.WorkCenterFormView)
            }
        ]
    }
];
