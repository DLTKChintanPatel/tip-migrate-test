// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { LocationToFactoryRelationListComponent } from './locationToFactoryRelationList.component';

  name: "app.locationtofactoryrelation.locationtofactoryrelationlist",
  url: "/locationtofactoryrelationlist",
  component: LocationToFactoryRelationListComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'locationtofactoryrelationlist',
//   loadComponent: () => import('./locationtofactoryrelationlist.component').then(m => m.LocationToFactoryRelationListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/locationtofactoryrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('locationToFactoryRelationList')]);