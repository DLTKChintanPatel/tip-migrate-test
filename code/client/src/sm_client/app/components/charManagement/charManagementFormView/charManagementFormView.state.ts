// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CharManagementFormView} from './charManagementFormView.component';

  name: "app.charmanagement.charmanagementformview";
  url: "/charmanagementformview";
  component: CharManagementFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'charmanagementformview',
//   loadComponent: () => import('./charmanagementformview.component').then(m => m.CharManagementFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/charmanagementformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('charManagementFormView')]);