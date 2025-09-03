// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { AmTypePopUpComponent } from "./amTypePopUp.component";

    name: 'app.amtype.amtypepopup';
    url: '/amtypepopup';
    component: AmTypePopUpComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amtypepopup',
//   loadComponent: () => import('./amtypepopup.component').then(m => m.AmTypePopUpComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amtypepopup']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amTypePopUp')]);