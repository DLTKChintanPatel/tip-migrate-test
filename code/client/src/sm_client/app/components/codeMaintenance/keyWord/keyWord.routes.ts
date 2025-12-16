import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./keyWord.component').then(m => m.KeyWord),
    children: [
        {
            path: "",
            redirectTo: 'keywordquery',
            pathMatch: 'full'
        },
        {
            path: 'keywordquery',
            loadComponent: () => import('./keyWordQuery/keyWordQuery.component').then(m => m.KeyWordQuery)
        },
        {
            path: 'keywordlist',
            loadComponent: () => import('./keyWordList/keyWordList.component').then(m => m.KeyWordList)
        },
        {
            path: 'keywordformview',
            loadComponent: () => import('./keyWordFormView/keyWordFormView.component').then(m => m.KeyWordFormView)
        }
    ]
}];

export const KeyWordRoute = applyUnsavedChangesGuard(routes);
