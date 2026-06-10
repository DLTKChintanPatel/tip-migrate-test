import { Routes } from '@angular/router';

export const FactoryToOperationRelationRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./factoryToOperationRelation.component').then(m => m.FactoryToOperationRelation),
        children: [
            {
                path: '',
                redirectTo: 'factorytooperationrelationquery',
                pathMatch: 'full'
            },
            {
                path: 'factorytooperationrelationquery',
                loadComponent: () => import('./factoryToOperationRelationQuery/factoryToOperationRelationQuery.component').then(m => m.FactoryToOperationRelationQuery)
            },
            {
                path: 'factorytooperationrelationlist',
                loadComponent: () => import('./factoryToOperationRelationList/factoryToOperationRelationList.component').then(m => m.FactoryToOperationRelationList)
            },
            {
                path: 'factorytooperationrelationoperationcode',
                loadComponent: () => import('./factoryToOperationRelationOperationCode/factoryToOperationRelationOperationCode.component').then(m => m.FactoryToOperationRelationOperationCode)
            }
        ]
    }
];
