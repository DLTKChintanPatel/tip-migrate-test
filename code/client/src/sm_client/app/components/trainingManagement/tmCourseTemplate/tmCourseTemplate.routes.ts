import { Routes } from '@angular/router';

export const TmCourseTemplateRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmCourseTemplate.component').then(m => m.TmCourseTemplate),
    children: [
      {
        path: '',
        redirectTo: 'tmcoursetemplatelist',
        pathMatch: 'full'
      },
      {
        path: 'tmcoursetemplatelist',
        loadComponent: () => import('./tmCourseTemplateList/tmCourseTemplateList.component').then(m => m.TmCourseTemplateList)
      },
      {
        path: 'tmcoursetemplatecourse',
        loadComponent: () => import('./tmCourseTemplateCourse/tmCourseTemplateCourse.component').then(m => m.TmCourseTemplateCourse)
      }
    ]
  }
];
