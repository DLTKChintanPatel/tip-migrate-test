// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {Chart} from './chart.component';

    name: "app.suppliermanagement.suppliercommadmin.chart";
    url: "/chart";
    component: Chart
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chart',
//   loadComponent: () => import('./chart.component').then(m => m.Chart),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chart'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chart')])