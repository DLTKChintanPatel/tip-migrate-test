// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmPersonnelClassFormView} from './tmPersonnelClassFormView.component';

  name: "app.trainingmanagement.tmpersonnelclass.tmpersonnelclassformview";
  url: "/tmpersonnelclassformview";
  component: TmPersonnelClassFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmpersonnelclassformview',
//   loadComponent: () => import('./tmpersonnelclassformview.component').then(m => m.TmPersonnelClassFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmpersonnelclassformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmPersonnelClassFormView')]);