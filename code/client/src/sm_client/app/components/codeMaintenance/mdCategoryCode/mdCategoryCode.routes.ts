import { Routes } from "@angular/router";

export const MdCategoryCodeRoute: Routes = [{
    path: "",
    loadComponent: () => import('./mdCategoryCode.component').then(m => m.MDCategoryCode),
    children: [
        {
            path: "",
            redirectTo: 'mdcategorycodequery',
            pathMatch: 'full'
        },
        {
            path: 'mdcategorycodequery',
            loadComponent: () => import('./mdCategoryCodeQuery/mdCategoryCodeQuery.component').then(m => m.MDCategoryCodeQuery)
        },
        {
            path: 'mdcategorycodelist',
            loadComponent: () => import('./mdCategoryCodeList/mdCategoryCodeList.component').then(m => m.MDCategoryCodeList)
        },
        {
            path: 'mdcategorycodeformview',
            loadComponent: () => import('./mdCategoryCodeFormView/mdCategoryCodeFormView.component').then(m => m.MDCategoryCodeFormView)
        }
    ]
}];
