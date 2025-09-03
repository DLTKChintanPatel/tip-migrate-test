// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ApprRejectList} from './apprRejectList.component';

  name: "app.codemaintenance.apprreject.apprrejectlist";
  url: "/apprrejectlist";
  component: ApprRejectList
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apprrejectlist',
//   loadComponent: () => import('./apprrejectlist.component').then(m => m.ApprRejectList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apprrejectlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ApprRejectList')])