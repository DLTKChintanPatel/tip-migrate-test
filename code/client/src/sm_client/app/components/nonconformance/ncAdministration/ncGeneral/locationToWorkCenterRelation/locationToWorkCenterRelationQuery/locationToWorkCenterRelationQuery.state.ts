// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { LocationToWorkCenterRelationQueryComponent } from "./locationToWorkCenterRelationQuery.component";

  name: "app.locationtoworkCenterrelation.locationtoworkCenterrelationquery";
  url: "/locationtoworkCenterrelationquery";
  component: LocationToWorkCenterRelationQueryComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'locationtoworkCenterrelationquery',
//   loadComponent: () => import('./locationtoworkcenterrelationquery.component').then(m => m.LocationToWorkCenterRelationQueryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/locationtoworkCenterrelationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('locationToWorkCenterRelationQuery')]);