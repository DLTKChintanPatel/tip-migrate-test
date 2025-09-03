// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { LocationToWorkCenterRelationListComponent } from "./locationToWorkCenterRelationList.component";

  name: "app.locationtoworkCenterrelation.locationtoworkCenterrelationlist";
  url: "/locationtoworkCenterrelationlist";
  component: LocationToWorkCenterRelationListComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'locationtoworkCenterrelationlist',
//   loadComponent: () => import('./locationtoworkcenterrelationlist.component').then(m => m.LocationToWorkCenterRelationListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/locationtoworkCenterrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('locationToWorkCenterRelationList')]);