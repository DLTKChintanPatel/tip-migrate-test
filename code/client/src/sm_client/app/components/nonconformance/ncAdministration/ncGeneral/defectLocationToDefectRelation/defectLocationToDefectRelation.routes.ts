import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./defectLocationToDefectRelation.component').then(m => m.DefectLocationToDefectRelation),
        children: [
            {
                path: '',
                redirectTo: 'defectlocationtodefectrelationquery',
                pathMatch: 'full'
            },
            {
                path: 'defectlocationtodefectrelationquery',
                loadComponent: () => import('./defectLocationToDefectRelationQuery/defectLocationToDefectRelationQuery.component').then(m => m.DefectLocationToDefectRelationQuery)
            },
            {
                path: 'defectlocationtodefectrelationlist',
                loadComponent: () => import('./defectLocationToDefectRelationList/defectLocationToDefectRelationList.component').then(m => m.DefectLocationToDefectRelationList)
            },
            {
                path: 'defectlocationtodefectrelationdefectcode',
                loadComponent: () => import('./defectLocationToDefectRelationDefectCode/defectLocationToDefectRelationDefectCode.component').then(m => m.DefectLocationToDefectRelationDefectCode)
            }
        ]
    }
];

export const DefectLocationToDefectRelationRoutes = applyUnsavedChangesGuard(routes);
