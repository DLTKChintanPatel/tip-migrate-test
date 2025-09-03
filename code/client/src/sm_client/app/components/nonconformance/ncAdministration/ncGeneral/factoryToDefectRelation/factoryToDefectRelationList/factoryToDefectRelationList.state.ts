// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {FactoryToDefectRelationList} from './factoryToDefectRelationList.component';

  name: "app.factorytodefectrelation.factorytodefectrelationlist";
  url: "/factorytodefectrelationlist";
  component: FactoryToDefectRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'factorytodefectrelationlist',
//   loadComponent: () => import('./factorytodefectrelationlist.component').then(m => m.FactoryToDefectRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/factorytodefectrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('factoryToDefectRelationList')]);