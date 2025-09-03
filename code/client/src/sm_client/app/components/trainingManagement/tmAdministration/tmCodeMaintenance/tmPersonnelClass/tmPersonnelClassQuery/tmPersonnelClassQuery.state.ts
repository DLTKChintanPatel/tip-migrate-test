// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmPersonnelClassQuery} from './tmPersonnelClassQuery.component';

  name: "app.trainingmanagement.tmpersonnelclass.tmpersonnelclassquery",
  url: "/tmpersonnelclassquery",
  component: TmPersonnelClassQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmpersonnelclassquery',
//   loadComponent: () => import('./tmpersonnelclassquery.component').then(m => m.TmPersonnelClassQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmpersonnelclassquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmPersonnelClassQuery')]);