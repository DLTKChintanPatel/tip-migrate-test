// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {StandardTextQuery} from './standardTextQuery.component';

  name: "app.codemaintenance.standardtext.standardtextquery",
  url: "/standardtextquery",
  component: StandardTextQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'standardtextquery',
//   loadComponent: () => import('./standardtextquery.component').then(m => m.StandardTextQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/standardtextquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('standardTextQuery')]);