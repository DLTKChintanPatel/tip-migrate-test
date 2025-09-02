// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {DefectToFactoryRelation} from './defectToFactoryRelation.component';

  name: "app.defecttofactoryrelation",
  url: "/defecttofactoryrelation",
  component: DefectToFactoryRelation,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'defecttofactoryrelation',
//   loadComponent: () => import('./defecttofactoryrelation.component').then(m => m.DefectToFactoryRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/defecttofactoryrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('defectToFactoryRelation')]);