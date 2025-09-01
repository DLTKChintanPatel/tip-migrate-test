// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ApprRejectQuery} from './apprRejectQuery.component';

  name: "app.codemaintenance.apprreject.apprrejectquery",
  url: "/apprrejectquery",
  component: ApprRejectQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apprrejectquery',
//   loadComponent: () => import('./apprrejectquery.component').then(m => m.ApprRejectQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apprrejectquery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ApprRejectQuery')])