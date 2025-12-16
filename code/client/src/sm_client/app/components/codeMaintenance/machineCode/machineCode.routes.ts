import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./machineCode.component').then(m => m.MachineCode),
        children: [
            {
                path: '',
                redirectTo: 'machinecodequery',
                pathMatch: 'full'
            },
            {
                path: 'machinecodequery',
                loadComponent: () => import('./machineCodeQuery/machineCodeQuery.component').then(m => m.MachineCodeQuery)
            },
            {
                path: 'machinecodelist',
                loadComponent: () => import('./machineCodeList/machineCodeList.component').then(m => m.MachineCodeList)
            },
            {
                path: 'machinecodeformview',
                loadComponent: () => import('./machineCodeFormView/machineCodeFormView.component').then(m => m.MachineCodeFormView)
            }
        ]
    }
];

export const MachineCodeRoutes = applyUnsavedChangesGuard(routes);
