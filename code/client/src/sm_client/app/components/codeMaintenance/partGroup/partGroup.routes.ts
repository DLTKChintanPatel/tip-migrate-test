import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./partGroup.component').then(m => m.PartGroup),
        children: [
            {
                path: '',
                redirectTo: 'partgroupquery',
                pathMatch: 'full'
            },
            {
                path: 'partgroupquery',
                loadComponent: () => import('./partGroupQuery/partGroupQuery.component').then(m => m.PartGroupQuery)
            },
            {
                path: 'partgrouplist',
                loadComponent: () => import('./partGroupList/partGroupList.component').then(m => m.PartGroupList)
            },
            {
                path: 'partgroupformview',
                loadComponent: () => import('./partGroupFormView/partGroupFormView.component').then(m => m.PartGroupFormView)
            },
            {
                path: "partgroupclausecoderelation",
                loadComponent: () => import("./partGroupClauseCodeRelation/partGroupClauseCodeRelation.component").then(m => m.PartGroupClauseCodeRelation)
            }
        ]
    }
];

export const PartGroupRoutes = applyUnsavedChangesGuard(routes);
