import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./locationToWorkCenterRelation.component').then(m => m.LocationToWorkCenterRelationComponent),
        children: [
            {
                path: '',
                redirectTo: 'locationtoworkcenterrelationquery',
                pathMatch: 'full'
            },
            {
                path: 'locationtoworkcenterrelationquery',
                loadComponent: () => import('./locationToWorkCenterRelationQuery/locationToWorkCenterRelationQuery.component').then(m => m.LocationToWorkCenterRelationQueryComponent)
            },
            {
                path: 'locationtoworkcenterrelationlist',
                loadComponent: () => import('./locationToWorkCenterRelationList/locationToWorkCenterRelationList.component').then(m => m.LocationToWorkCenterRelationListComponent)
            },
            {
                path: 'locationtoworkcenterrelationresult',
                loadComponent: () => import('./locationToWorkCenterRelationResult/locationToWorkCenterRelationResult.component').then(m => m.LocationToWorkCenterRelationResultComponent)
            }
        ]
    }
];

export const LocationToWorkCenterRelationRoutes = applyUnsavedChangesGuard(routes);
