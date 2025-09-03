// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TitleOccupationList} from './titleOccupationList.component';

  name: "app.codemaintenance.titleoccupation.titleoccupationlist",
  url: "/titleoccupationlist",
  component: TitleOccupationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'titleoccupationlist',
//   loadComponent: () => import('./titleoccupationlist.component').then(m => m.TitleOccupationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/titleoccupationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('titleOccupationList')]);