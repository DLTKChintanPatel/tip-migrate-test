// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { LocationToFactoryRelationQueryComponent } from './locationToFactoryRelationQuery.component';

  name: "app.locationtofactoryrelation.locationtofactoryrelationquery";
  url: "/locationtofactoryrelationquery";
  component: LocationToFactoryRelationQueryComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'locationtofactoryrelationquery',
//   loadComponent: () => import('./locationtofactoryrelationquery.component').then(m => m.LocationToFactoryRelationQueryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/locationtofactoryrelationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('locationToFactoryRelationQuery')]);