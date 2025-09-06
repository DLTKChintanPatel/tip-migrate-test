// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { GtProcessCaliResultsComponent } from "./gtProcessCaliResults.component";

    name: 'app.gtprocess.gtprocesscaliresults',
    url: '/gtprocesscaliresults',
    component: GtProcessCaliResultsComponent,
    params:   {
        "ncStatus": null,
        "ncNumber": null,
        "ncsn":     null
    },
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'gtprocesscaliresults',
//   loadComponent: () => import('./gtProcessCaliResults.component').then(m => m.GtProcessCaliResultsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/gtprocesscaliresults'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('gtProcessCaliResults')])