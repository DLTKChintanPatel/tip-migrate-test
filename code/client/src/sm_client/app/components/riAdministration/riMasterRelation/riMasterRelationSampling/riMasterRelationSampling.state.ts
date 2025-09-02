// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiMasterRelationSampling } from "./riMasterRelationSampling.component";

  name: "app.rimasterrelation.rimasterrelationsampling",
  url: "/rimasterrelationsampling",
  component: RiMasterRelationSampling
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimasterrelationsampling',
//   loadComponent: () => import('./rimasterrelationsampling.component').then(m => m.RiMasterRelationSampling),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimasterrelationsampling']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riMasterRelationSampling')]);