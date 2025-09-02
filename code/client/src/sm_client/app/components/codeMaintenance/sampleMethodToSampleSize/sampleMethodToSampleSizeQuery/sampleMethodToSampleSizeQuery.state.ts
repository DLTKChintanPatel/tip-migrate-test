// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SampleMethodToSampleSizeQuery } from "./sampleMethodToSampleSizeQuery.component";

    name: "app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizequery",
    url: "/samplemethodtosamplesizequery",
    component: SampleMethodToSampleSizeQuery
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'samplemethodtosamplesizequery',
//   loadComponent: () => import('./samplemethodtosamplesizequery.component').then(m => m.SampleMethodToSampleSizeQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/samplemethodtosamplesizequery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sampleMethodToSampleSizeQuery')]);