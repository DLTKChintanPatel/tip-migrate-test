import { Routes } from "@angular/router";

export const FactoryToDefectRelationRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./factoryToDefectRelation.component').then(m => m.FactoryToDefectRelation),
        children: [
            {
                path: '',
                redirectTo: 'factorytodefectrelationquery',
                pathMatch: 'full'
            },
            {
                path: 'factorytodefectrelationquery',
                loadComponent: () => import('./factoryToDefectRelationQuery/factoryToDefectRelationQuery.component').then(m => m.FactoryToDefectRelationQuery)
            },
            {
                path: 'factorytodefectrelationlist',
                loadComponent: () => import('./factoryToDefectRelationList/factoryToDefectRelationList.component').then(m => m.FactoryToDefectRelationList)
            },
            {
                path: 'factorytodefectrelationdefectcode',
                loadComponent: () => import('./factoryToDefectRelationDefectCode/factoryToDefectRelationDefectCode.component').then(m => m.FactoryToDefectRelationDefectCode)
            }
        ]
    }
];
