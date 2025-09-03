// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SourceResultsComponent } from "./sourceResults.component";

  name: "app.sourceinspection.sourceresults",
  url: "/sourceinspection",
  component: SourceResultsComponent,
  params: { data: null, fromState: null, readOnly: false }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sourceinspection',
//   loadComponent: () => import('./sourceresultsn.component').then(m => m.SourceResultsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sourceinspection']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sourceResultsn')]);