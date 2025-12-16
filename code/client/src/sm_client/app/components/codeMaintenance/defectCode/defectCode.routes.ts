import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./defectCode.component').then(m => m.DefectCode),
        children: [
            {
                path: '',
                redirectTo: 'defectcodequery',
                pathMatch: 'full'
            },
            {
                path: 'defectcodequery',
                loadComponent: () => import('./defectCodeQuery/defectCodeQuery.component').then(m => m.DefectCodeQuery)
            },
            {
                path: 'defectcodelist',
                loadComponent: () => import('./defectCodeList/defectCodeList.component').then(m => m.DefectCodeList)
            },
            {
                path: 'defectcodeformview',
                loadComponent: () => import('./defectCodeFormView/defectCodeFormView.component').then(m => m.DefectCodeFormView)
            }
        ]
    }
];

export const DefectCodeRoutes = applyUnsavedChangesGuard(routes);
