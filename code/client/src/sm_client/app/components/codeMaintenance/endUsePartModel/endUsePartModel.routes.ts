import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./endUsePartModel.component').then(m => m.EndUsePartModel),
        children: [
            {
                path: '',
                redirectTo: 'endusepartmodelquery',
                pathMatch: 'full'
            },
            {
                path: 'endusepartmodelquery',
                loadComponent: () => import('./endUsePartModelQuery/endUsePartModelQuery.component').then(m => m.EndUsePartModelQuery)
            },
            {
                path: 'endusepartmodellist',
                loadComponent: () => import('./endUsePartModelList/endUsePartModelList.component').then(m => m.EndUsePartModelList)
            },
            {
                path: 'endusepartmodelformview',
                loadComponent: () => import('./endUsePartModelFormView/endUsePartModelFormView.component').then(m => m.EndUsePartModelFormView)
            },
            {
                path: 'endusepartmodelloginidrelation',
                loadComponent: () => import('./endUsePartModelLoginIdRelation/endUsePartModelLoginIdRelation.component').then(m => m.EndUsePartModelLoginIdRelation)
            }
        ]
    }
];

export const EndUsePartModelRoutes = applyUnsavedChangesGuard(routes);
