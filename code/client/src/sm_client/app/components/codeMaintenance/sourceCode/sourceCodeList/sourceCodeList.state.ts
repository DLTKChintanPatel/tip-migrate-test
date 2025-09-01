// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SourceCodeList} from './sourceCodeList.component';

  name: "app.codemaintenance.sourcecode.sourcecodelist",
  url: "/sourcecodelist",
  component: SourceCodeList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sourcecodelist',
//   loadComponent: () => import('./sourcecodelist.component').then(m => m.SourceCodeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sourcecodelist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sourceCodeList')])