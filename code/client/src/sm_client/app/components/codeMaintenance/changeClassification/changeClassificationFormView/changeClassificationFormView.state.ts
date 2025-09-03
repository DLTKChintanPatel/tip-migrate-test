// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ChangeClassificationFormView} from './changeClassificationFormView.component';

  name: "app.codemaintenance.changeclassification.changeclassificationformview",
  url: "/changeclassificationformview",
  component: ChangeClassificationFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'changeclassificationformview',
//   loadComponent: () => import('./changeclassificationformview.component').then(m => m.ChangeClassificationFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/changeclassificationformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('changeClassificationFormView')]);