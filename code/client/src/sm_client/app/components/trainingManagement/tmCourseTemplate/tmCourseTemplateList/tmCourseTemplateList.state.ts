// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { TmCourseTemplateList } from "./tmCourseTemplateList.component";

    name: 'app.tmcoursetemplate.tmcoursetemplatelist';
    url: '/tmcoursetemplatelist';
    component: TmCourseTemplateList
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'tmcoursetemplatelist',
//   loadComponent: () => import('./tmcoursetemplatelist.component').then(m => m.TmCourseTemplateList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/tmcoursetemplatelist']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmCourseTemplateList')]);