// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {DefectToFactoryRelationFactoryCode} from './defectToFactoryRelationFactoryCode.component';

  name: "app.defecttofactoryrelation.defecttofactoryrelationfactorycode";
  url: "/defecttofactoryrelationfactorycode";
  component: DefectToFactoryRelationFactoryCode
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'defecttofactoryrelationfactorycode',
//   loadComponent: () => import('./defecttofactoryrelationfactorycode.component').then(m => m.DefectToFactoryRelationFactoryCode),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/defecttofactoryrelationfactorycode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('defectToFactoryRelationFactoryCode')]);