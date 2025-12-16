import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./locationToFactoryRelation.component').then(m => m.LocationToFactoryRelationComponent),
        children: [
            {
                path: '',
                redirectTo: 'locationtofactoryrelationquery',
                pathMatch: 'full'
            },
            {
                path: 'locationtofactoryrelationquery',
                loadComponent: () => import('./locationToFactoryRelationQuery/locationToFactoryRelationQuery.component').then(m => m.LocationToFactoryRelationQueryComponent)
            },
            {
                path: 'locationtofactoryrelationlist',
                loadComponent: () => import('./locationToFactoryRelationList/locationToFactoryRelationList.component').then(m => m.LocationToFactoryRelationListComponent)
            },
            {
                path: 'locationtofactoryrelationresult',
                loadComponent: () => import('./locationToFactoryRelationResult/locationToFactoryRelationResult.component').then(m => m.LocationToFactoryRelationResultComponent)
            }
        ]
    }
];

export const LocationToFactoryRelationRoutes = applyUnsavedChangesGuard(routes);
