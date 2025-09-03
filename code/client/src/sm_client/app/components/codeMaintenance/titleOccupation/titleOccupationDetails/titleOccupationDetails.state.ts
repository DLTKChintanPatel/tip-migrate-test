// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TitleOccupationDetails} from './titleOccupationDetails.component';

  name: "app.codemaintenance.titleoccupation.titleoccupationdetails";
  url: "/titleoccupationdetails";
  component: TitleOccupationDetails
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'titleoccupationdetails',
//   loadComponent: () => import('./titleoccupationdetails.component').then(m => m.TitleOccupationDetails),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/titleoccupationdetails']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('titleOccupationDetails')]);