import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./programCode.component').then(m => m.ProgramCode),
        children: [
            {
                path: '',
                redirectTo: 'programcodequery',
                pathMatch: 'full'
            },
            {
                path: 'programcodequery',
                loadComponent: () => import('./programCodeQuery/programCodeQuery.component').then(m => m.ProgramCodeQuery)
            },
            {
                path: 'programcodelist',
                loadComponent: () => import('./programCodeList/programCodeList.component').then(m => m.ProgramCodeList)
            },
            {
                path: 'programcodeformview',
                loadComponent: () => import('./programCodeFormView/programCodeFormView.component').then(m => m.ProgramCodeFormView)
            }
        ]
    }
];

export const ProgramCodeRoutes = applyUnsavedChangesGuard(routes);
