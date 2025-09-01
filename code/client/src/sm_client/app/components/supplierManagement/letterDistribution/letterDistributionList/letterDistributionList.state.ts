// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { LetterDistributionListComponent } from "./letterDistributionList.component";

  name: "app.suppliermanagement.letterdistribution.letterdistributionlist",
  url: "/letterdistributionlist",
  component: LetterDistributionListComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'letterdistributionlist',
//   loadComponent: () => import('./letterdistributionlist.component').then(m => m.LetterDistributionListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/letterdistributionlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('letterDistributionList')])