// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmProcessingComponent } from './cmProcessing.component';

  name: "app.changemanagement.cmprocessing",
  url: "/cmprocessing",
  component: CmProcessingComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cmprocessing',
//   loadComponent: () => import('./cmprocessing.component').then(m => m.CmProcessingComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmprocessing']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('cmProcessing')]);