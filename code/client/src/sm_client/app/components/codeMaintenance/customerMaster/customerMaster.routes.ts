import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./customerMaster.component').then(m => m.CustomerMaster),
        children: [
            {
                path: '',
                redirectTo: 'customermasterquery',
                pathMatch: 'full'
            },
            {
                path: 'customermasterquery',
                loadComponent: () => import('./customerMasterQuery/customerMasterQuery.component').then(m => m.CustomerMasterQuery)
            },
            {
                path: 'customermasterlist',
                loadComponent: () => import('./customerMasterList/customerMasterList.component').then(m => m.CustomerMasterList)
            },
            {
                path: 'customermastergeneral',
                loadComponent: () => import('./customerMasterGeneral/customerMasterGeneral.component').then(m => m.CustomerMasterGeneral)
            },
            {
                path: 'customermasteraddress',
                loadComponent: () => import('./customerMasterAddress/customerMasterAddress.component').then(m => m.CustomerMasterAddress)
            },
            {
                path: 'customermastercontact',
                loadComponent: () => import('./customerMasterContact/customerMasterContact.component').then(m => m.CustomerMasterContact)
            },
            {
                path: 'customermasterpartnumber',
                loadComponent: () => import('./customerMasterPartNumber/customerMasterPartNumber.component').then(m => m.CustomerMasterPartNumber)
            }
        ]
    }
];
export const CustomerMasterRoutes = applyUnsavedChangesGuard(routes);
