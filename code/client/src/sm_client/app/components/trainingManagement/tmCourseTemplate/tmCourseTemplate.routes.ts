import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * TM Course Template Routes (Tier 2)
 *
 * Defines routes for the TM Course Template section and its child views.
 * Colocated with the tmCourseTemplate component for better maintainability.
 */
const routes: Routes = [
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

export const TmCourseTemplateRoutes = applyUnsavedChangesGuard(routes);
