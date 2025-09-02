// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiMasterRelationSkipLot } from "./riMasterRelationSkipLot.component";

  name: "app.rimasterrelation.rimasterrelationskiplot",
  url: "/rimasterrelationskiplot",
  component: RiMasterRelationSkipLot
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimasterrelationskiplot',
//   loadComponent: () => import('./rimasterrelationskiplot.component').then(m => m.RiMasterRelationSkipLot),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimasterrelationskiplot']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riMasterRelationSkipLot')]);