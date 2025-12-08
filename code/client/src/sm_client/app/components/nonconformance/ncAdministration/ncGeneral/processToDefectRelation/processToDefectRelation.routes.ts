import { Routes } from "@angular/router";

export const ProcessToDefectRelationRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./processToDefectRelation.component').then(m => m.ProcessToDefectRelation),
        children: [
            {
                path: '',
                redirectTo: 'processtodefectrelationquery',
                pathMatch: 'full'
            },
            {
                path: 'processtodefectrelationquery',
                loadComponent: () => import('./processToDefectRelationQuery/processToDefectRelationQuery.component').then(m => m.ProcessToDefectRelationQuery)
            },
            {
                path: 'processtodefectrelationlist',
                loadComponent: () => import('./processToDefectRelationList/processToDefectRelationList.component').then(m => m.ProcessToDefectRelationList)
            },
            {
                path: 'processtodefectrelationdefectcode',
                loadComponent: () => import('./processToDefectRelationDefectCode/processToDefectRelationDefectCode.component').then(m => m.ProcessToDefectRelationDefectCode)
            }
        ]
    }
];
