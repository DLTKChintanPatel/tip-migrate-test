// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeCaPopUp } from "./caPopUp.component";

  name: "app.catype.capopup";
  url: "/capopup";
  component: CaTypeCaPopUp 
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'capopup',
//   loadComponent: () => import('./catypecapopup.component').then(m => m.CaTypeCaPopUp),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/capopup']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeCaPopUp')]);