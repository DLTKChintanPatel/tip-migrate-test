import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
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
export const MdCategoryCodeRoute = applyUnsavedChangesGuard(routes);
