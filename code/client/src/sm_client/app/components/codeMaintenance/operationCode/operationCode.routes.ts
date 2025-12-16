import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./operationCode.component').then(m => m.OperationCodeComponent),
        children: [
            {
                path: '',
                redirectTo: 'operationcodequery',
                pathMatch: 'full'
            },
            {
                path: 'operationcodequery',
                loadComponent: () => import('./operationCodeQuery/operationCodeQuery.component').then(m => m.OperationCodeQueryComponent)
            },
            {
                path: 'operationcodelist',
                loadComponent: () => import('./operationCodeList/operationCodeList.component').then(m => m.OperationCodeListComponent)
            },
            {
                path: 'operationcodedetails',
                loadComponent: () => import('./operationCodeDetails/operationCodeDetails.component').then(m => m.OperationCodeDetailsComponent)
            },
            {
                path: 'operationcodeapprovals',
                loadComponent: () => import('./operationCodeApprovals/operationCodeApprovals.component').then(m => m.OperationCodeApprovalsComponent)
            },
            {
                path: 'operationcodedefectrelation',
                loadComponent: () => import('./operationCodeDefectRelation/operationCodeDefectRelation.component').then(m => m.OperationCodeDefectRelationComponent)
            },
            {
                path: 'operationcodeskilllevelrelation',
                loadComponent: () => import('./operationCodeSkillLevelRelation/operationCodeSkillLevelRelation.component').then(m => m.OperationCodeSkillLevelRelationComponent)
            },
            {
                path: 'operationcustomdatacapture',
                loadComponent: () => import('./operationCustomDataCapture/operationCustomDataCapture.component').then(m => m.OperationCustomDataCaptureComponent)
            }
        ]
    }
];
export const OperationCodeRoutes = applyUnsavedChangesGuard(routes);
