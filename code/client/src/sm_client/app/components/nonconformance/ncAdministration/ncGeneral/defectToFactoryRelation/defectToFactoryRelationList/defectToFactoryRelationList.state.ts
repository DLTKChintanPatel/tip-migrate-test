// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {DefectToFactoryRelationList} from './defectToFactoryRelationList.component';

  name: "app.defecttofactoryrelation.defecttofactoryrelationlist",
  url: "/defecttofactoryrelationlist",
  component: DefectToFactoryRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'defecttofactoryrelationlist',
//   loadComponent: () => import('./defecttofactoryrelationlist.component').then(m => m.DefectToFactoryRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/defecttofactoryrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('defectToFactoryRelationList')]);