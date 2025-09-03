// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RepairQuery} from './repairQuery.component';

  name: "app.codemaintenance.repair.repairquery";
  url: "/repairquery";
  component: RepairQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'repairquery',
//   loadComponent: () => import('./repairquery.component').then(m => m.RepairQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/repairquery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('repairQuery')])