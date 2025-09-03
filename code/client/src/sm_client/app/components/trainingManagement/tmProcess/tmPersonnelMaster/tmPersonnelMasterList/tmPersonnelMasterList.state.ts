// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { TmPersonnelMasterListComponent } from "./tmPersonnelMasterList.component";

  name: "app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist",
  url: "/tmpersonnelmasterlist",
  component: TmPersonnelMasterListComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'tmpersonnelmasterlist',
//   loadComponent: () => import('./tmpersonnelmasterlist.component').then(m => m.TmPersonnelMasterListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/tmpersonnelmasterlist']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmPersonnelMasterList')]);