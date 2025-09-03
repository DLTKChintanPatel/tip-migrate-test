// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { TmCourseTemplateCourse } from "./tmCourseTemplateCourse.component";

    name: 'app.tmcoursetemplate.tmcoursetemplatecourse';
    url: '/tmcoursetemplatecourse';
    component: TmCourseTemplateCourse
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'tmcoursetemplatecourse',
//   loadComponent: () => import('./tmcoursetemplatecourse.component').then(m => m.TmCourseTemplateCourse),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/tmcoursetemplatecourse']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmCourseTemplateCourse')]);