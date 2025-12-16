import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./taskCode.component').then(m => m.TaskCode),
    children: [
        {
            path: "",
            redirectTo: 'taskcodequery',
            pathMatch: 'full'
        },
        {
            path: 'taskcodequery',
            loadComponent: () => import('./taskCodeQuery/taskCodeQuery.component').then(m => m.TaskCodeQuery)
        },
        {
            path: 'taskcodelist',
            loadComponent: () => import('./taskCodeList/taskCodeList.component').then(m => m.TaskCodeList)
        },
        {
            path: 'taskcodeformview',
            loadComponent: () => import('./taskCodeFormView/taskCodeFormView.component').then(m => m.TaskCodeFormView)
        }
    ]
}];
export const TaskCodeRoute = applyUnsavedChangesGuard(routes);
