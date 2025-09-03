// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { LocationToFactoryRelationResultComponent } from './locationToFactoryRelationResult.component';

  name: "app.locationtofactoryrelation.locationtofactoryrelationresult";
  url: "/locationtofactoryrelationresult";
  component: LocationToFactoryRelationResultComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'locationtofactoryrelationresult',
//   loadComponent: () => import('./locationtofactoryrelationresult.component').then(m => m.LocationToFactoryRelationResultComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/locationtofactoryrelationresult']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('locationToFactoryRelationResult')]);