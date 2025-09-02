// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmPersonnelTypeFormView} from './tmPersonnelTypeFormView.component';

  name: "app.trainingmanagement.tmpersonneltype.tmpersonneltypeformview",
  url: "/tmpersonneltypeformview",
  component: TmPersonnelTypeFormView
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmpersonneltypeformview',
//   loadComponent: () => import('./tmpersonneltypeformview.component').then(m => m.TmPersonnelTypeFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmpersonneltypeformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('TmPersonnelTypeFormView')]);