import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./standardText.component').then(m => m.StandardText),
        children: [
            {
                path: '',
                redirectTo: 'standardtextquery',
                pathMatch: 'full'
            },
            {
                path: 'standardtextquery',
                loadComponent: () => import('./standardTextQuery/standardTextQuery.component').then(m => m.StandardTextQuery)
            },
            {
                path: 'standardtextlist',
                loadComponent: () => import('./standardTextList/standardTextList.component').then(m => m.StandardTextList)
            },
            {
                path: 'standardtextformview',
                loadComponent: () => import('./standardTextFormView/standardTextFormView.component').then(m => m.StandardTextFormView)
            }
        ]
    }
];

export const StandardTextRoutes = applyUnsavedChangesGuard(routes);
