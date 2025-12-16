import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./mdTaskCode.component').then(m => m.MdTaskCode),
    children: [
        {
            path: "",
            redirectTo: 'mdtaskcodequery',
            pathMatch: 'full'
        },
        {
            path: 'mdtaskcodequery',
            loadComponent: () => import('./mdTaskCodeQuery/mdTaskCodeQuery.component').then(m => m.MdTaskCodeQuery)
        },
        {
            path: 'mdtaskcodelist',
            loadComponent: () => import('./mdTaskCodeList/mdTaskCodeList.component').then(m => m.MdTaskCodeList)
        },
        {
            path: 'mdtaskcodeformview',
            loadComponent: () => import('./mdTaskCodeFormView/mdTaskCodeFormView.component').then(m => m.MdTaskCodeFormView)
        }
    ]
}];

export const MdTaskCodeRoute = applyUnsavedChangesGuard(routes);
