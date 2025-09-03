// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {QualitativeIndicatorList} from './qualitativeIndicatorList.component';

  name: "app.codemaintenance.qualitativeindicator.qualitativeindicatorlist";
  url: "/qualitativeindicatorlist";
  component: QualitativeIndicatorList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'qualitativeindicatorlist',
//   loadComponent: () => import('./qualitativeindicatorlist.component').then(m => m.QualitativeIndicatorList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/qualitativeindicatorlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('qualitativeIndicatorList')]);