import { Routes } from "@angular/router";

export const DmCategoryRoute: Routes = [{
    path: "",
    loadComponent: () => import('./dmCategory.component').then(m => m.DmCategory),
    children: [
        {
            path: "",
            redirectTo: 'dmcategoryquery',
            pathMatch: 'full'
        },
        {
            path: 'dmcategoryquery',
            loadComponent: () => import('./dmCategoryQuery/dmCategoryQuery.component').then(m => m.DmCategoryQuery)
        },
        {
            path: 'dmcategorylist',
            loadComponent: () => import('./dmCategoryList/dmCategoryList.component').then(m => m.DmCategoryList)
        },
        {
            path: 'dmcategoryformview',
            loadComponent: () => import('./dmCategoryFormView/dmCategoryFormView.component').then(m => m.DmCategoryFormView)
        }
    ]
}];
