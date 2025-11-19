import { Routes } from "@angular/router";

export const ProjectToProgramRelationRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./projectToProgramRelation.component').then(m => m.ProjectToProgramRelation),
        children: [
            {
                path: '',
                redirectTo: 'projecttoprogramrelationquery',
                pathMatch: 'full'
            },
            {
                path: 'projecttoprogramrelationquery',
                loadComponent: () => import('./projectToProgramRelationQuery/projectToProgramRelationQuery.component').then(m => m.ProjectToProgramRelationQuery)
            },
            {
                path: 'projecttoprogramrelationlist',
                loadComponent: () => import('./projectToProgramRelationList/projectToProgramRelationList.component').then(m => m.ProjectToProgramRelationList)
            },
            {
                path: 'projecttoprogramrelationprogramcode',
                loadComponent: () => import('./projectToProgramRelationProgramCode/projectToProgramRelationProgramCode.component').then(m => m.ProjectToProgramRelationProgramCode)
            }
        ]
    }
];
