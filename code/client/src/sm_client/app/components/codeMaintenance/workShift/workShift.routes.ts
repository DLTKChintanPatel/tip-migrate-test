import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./workShift.component').then(m => m.WorkShift),
        children: [
            {
                path: '',
                redirectTo: 'workshiftquery',
                pathMatch: 'full'
            },
            {
                path: 'workshiftquery',
                loadComponent: () => import('./workShiftQuery/workShiftQuery.component').then(m => m.WorkShiftQuery)
            },
            {
                path: 'workshiftlist',
                loadComponent: () => import('./workShiftList/workShiftList.component').then(m => m.WorkShiftList)
            },
            {
                path: 'workshiftformview',
                loadComponent: () => import('./workShiftFormView/workShiftFormView.component').then(m => m.WorkShiftFormView)
            }
        ]
    }
];

export const WorkShiftRoute = applyUnsavedChangesGuard(routes);
