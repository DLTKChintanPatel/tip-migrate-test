import { Routes } from "@angular/router";

export const TaskCodeRoute: Routes = [{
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
