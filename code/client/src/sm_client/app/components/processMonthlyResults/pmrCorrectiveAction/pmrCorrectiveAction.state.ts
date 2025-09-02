// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {PmrCorrectiveAction} from "./pmrCorrectiveAction.component";

    name: "app.processmonthlyresults.pmrcorrectiveaction",
    url: "/pmrcorrectiveaction",
    component: PmrCorrectiveAction,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'pmrcorrectiveaction',
//   loadComponent: () => import('./pmrcorrectiveaction.component').then(m => m.PmrCorrectiveAction),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/pmrcorrectiveaction']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('PmrCorrectiveAction')]);