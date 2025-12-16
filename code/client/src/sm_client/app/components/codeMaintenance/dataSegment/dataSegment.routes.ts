import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./dataSegment.component').then(m => m.DataSegment),
        children: [
            {
                path: '',
                redirectTo: 'datasegmentquery',
                pathMatch: 'full'
            },
            {
                path: 'datasegmentquery',
                loadComponent: () => import('./dataSegmentQuery/dataSegmentQuery.component').then(m => m.DataSegmentQuery)
            },
            {
                path: 'datasegmentlist',
                loadComponent: () => import('./dataSegmentList/dataSegmentList.component').then(m => m.DataSegmentList)
            },
            {
                path: 'datasegmentdetail',
                loadComponent: () => import('./dataSegmentDetail/dataSegmentDetail.component').then(m => m.DataSegmentDetail)
            }
        ]
    }
];
export const DataSegmentRoutes = applyUnsavedChangesGuard(routes);
