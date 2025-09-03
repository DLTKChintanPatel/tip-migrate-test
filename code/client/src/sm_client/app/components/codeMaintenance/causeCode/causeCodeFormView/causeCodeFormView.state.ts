// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CauseCodeFormView} from './causeCodeFormView.component';

  name: "app.codemaintenance.causecode.causecodeformview";
  url: "/causecodeformview";
  component: CauseCodeFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'causecodeformview',
//   loadComponent: () => import('./causecodeformview.component').then(m => m.CauseCodeFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/causecodeformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('causeCodeFormView')]);