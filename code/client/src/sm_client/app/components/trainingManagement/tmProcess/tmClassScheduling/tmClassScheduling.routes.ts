import { Routes } from '@angular/router';

export const TmClassSchedulingRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmClassScheduling.component').then(m => m.TmClassSchedulingComponent),
    children: [
      {
        path: '',
        redirectTo: 'classschedulinglist',
        pathMatch: 'full'
      },
      {
        path: 'classschedulinglist',
        loadComponent: () => import('./classSchedulingList/classSchedulingList.component').then(m => m.ClassSchedulingListComponent)
      },
      {
        path: 'tmclass',
        loadComponent: () => import('./tmClass/tmClass.component').then(m => m.TmClassComponent)
      },
      {
        path: 'tmscheduling',
        loadComponent: () => import('./tmScheduling/tmScheduling.component').then(m => m.TmSchedulingComponent)
      }
    ]
  }
];
