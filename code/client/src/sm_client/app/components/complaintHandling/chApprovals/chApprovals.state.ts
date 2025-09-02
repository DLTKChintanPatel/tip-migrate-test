// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChApprovalsComponent } from "./chApprovals.component";

    name: 'app.complainthandling.chapprovals',
    url: '/chapprovals',
    component: ChApprovalsComponent,
    params: {
        "canAutoProcess": null,
    }
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chapprovals',
//   loadComponent: () => import('./chapprovals.component').then(m => m.ChApprovalsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chapprovals']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chApprovals')]);