// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { LocationToWorkCenterRelationResultComponent } from "./locationToWorkCenterRelationResult.component";

  name: "app.locationtoworkCenterrelation.locationtoworkCenterrelationresult",
  url: "/locationtoworkCenterrelationresult",
  component: LocationToWorkCenterRelationResultComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'locationtoworkCenterrelationresult',
//   loadComponent: () => import('./locationtoworkcenterrelationresult.component').then(m => m.LocationToWorkCenterRelationResultComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/locationtoworkCenterrelationresult']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('locationToWorkCenterRelationResult')]);