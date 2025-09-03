// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TmJobType }  from './tmJobType.component';

  name: "app.trainingmanagement.tmjobtype",
  url: "/tmjobtype",
  component: TmJobType,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmjobtype',
//   loadComponent: () => import('./tmjobtype.component').then(m => m.TmJobType),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmjobtype']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmJobType')]);