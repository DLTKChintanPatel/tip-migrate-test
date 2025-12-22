import { Routes } from '@angular/router';

export const DefectToFactoryRelationRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./defectToFactoryRelation.component').then(m => m.DefectToFactoryRelation),
        children: [
            {
                path: '',
                redirectTo: 'defecttofactoryrelationquery',
                pathMatch: 'full'
            },
            {
                path: 'defecttofactoryrelationquery',
                loadComponent: () => import('./defectToFactoryRelationQuery/defectToFactoryRelationQuery.component').then(m => m.DefectToFactoryRelationQuery)
            },
            {
                path: 'defecttofactoryrelationlist',
                loadComponent: () => import('./defectToFactoryRelationList/defectToFactoryRelationList.component').then(m => m.DefectToFactoryRelationList)
            },
            {
                path: 'defecttofactoryrelationfactorycode',
                loadComponent: () => import('./defectToFactoryRelationFactoryCode/defectToFactoryRelationFactoryCode.component').then(m => m.DefectToFactoryRelationFactoryCode)
            }
        ]
    }
];
