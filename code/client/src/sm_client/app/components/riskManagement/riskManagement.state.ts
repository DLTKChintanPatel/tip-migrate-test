// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiskManagementComponent } from "./riskManagement.component";

    name: "app.riskmanagement",
    url: "/riskmanagement",
    component: RiskManagementComponent;
    abstract: true
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riskmanagement',
//   loadComponent: () => import('./riskmanagement.component').then(m => m.RiskManagementComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riskmanagement']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riskManagement')]);