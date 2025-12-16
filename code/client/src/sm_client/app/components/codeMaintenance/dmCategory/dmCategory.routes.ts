import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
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

export const DmCategoryRoute = applyUnsavedChangesGuard(routes);
