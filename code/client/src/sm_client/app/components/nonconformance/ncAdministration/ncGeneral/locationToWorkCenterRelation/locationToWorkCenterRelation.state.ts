// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { LocationToWorkCenterRelationComponent } from "./locationToWorkCenterRelation.component";

  name: "app.locationtoworkCenterrelation",
  url: "/locationtoworkCenterrelation",
  component: LocationToWorkCenterRelationComponent,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'locationtoworkCenterrelation',
//   loadComponent: () => import('./locationtoworkcenterrelation.component').then(m => m.LocationToWorkCenterRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/locationtoworkCenterrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('locationToWorkCenterRelation')]);