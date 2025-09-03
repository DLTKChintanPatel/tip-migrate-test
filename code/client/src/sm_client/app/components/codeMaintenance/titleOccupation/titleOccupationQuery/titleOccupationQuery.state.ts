// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TitleOccupationQuery} from './titleOccupationQuery.component';

  name: "app.codemaintenance.titleoccupation.titleoccupationquery",
  url: "/titleoccupationquery",
  component: TitleOccupationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'titleoccupationquery',
//   loadComponent: () => import('./titleoccupationquery.component').then(m => m.TitleOccupationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/titleoccupationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('titleOccupationQuery')]);