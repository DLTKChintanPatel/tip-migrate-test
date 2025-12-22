import { Routes } from "@angular/router";

export const ApqVoidRoute: Routes = [{
    path: "",
    loadComponent: () => import('./apqVoid.component').then(m => m.ApqVoid),
    children: [
        {
            path: "",
            redirectTo: 'apqvoidquery',
            pathMatch: 'full'
        },
        {
            path: 'apqvoidquery',
            loadComponent: () => import('./apqVoidQuery/apqVoidQuery.component').then(m => m.ApqVoidQuery)
        },
        {
            path: 'apqvoidlist',
            loadComponent: () => import('./apqVoidList/apqVoidList.component').then(m => m.ApqVoidList)
        },
        {
            path: 'apqvoidform',
            loadComponent: () => import('./apqVoidForm/apqVoidForm.component').then(m => m.ApqVoidForm)
        }
    ]
}];
