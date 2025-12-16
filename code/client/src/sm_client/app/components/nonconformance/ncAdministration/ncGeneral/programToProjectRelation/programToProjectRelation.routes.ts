import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./programToProjectRelation.component').then(m => m.ProgramToProjectRelation),
        children: [
            {
                path: '',
                redirectTo: 'programtoprojectrelationquery',
                pathMatch: 'full'
            },
            {
                path: 'programtoprojectrelationquery',
                loadComponent: () => import('./programToProjectRelationQuery/programToProjectRelationQuery.component').then(m => m.ProgramToProjectRelationQuery)
            },
            {
                path: 'programtoprojectrelationlist',
                loadComponent: () => import('./programToProjectRelationList/programToProjectRelationList.component').then(m => m.ProgramToProjectRelationList)
            },
            {
                path: 'programtoprojectrelationprojectcode',
                loadComponent: () => import('./programToProjectRelationProjectCode/programToProjectRelationProjectCode.component').then(m => m.ProgramToProjectRelationProjectCode)
            }
        ]
    }
];

export const ProgramToProjectRelationRoutes = applyUnsavedChangesGuard(routes);
