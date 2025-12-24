import { Routes } from '@angular/router';

export const MachineCodeRoutes: Routes = [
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
