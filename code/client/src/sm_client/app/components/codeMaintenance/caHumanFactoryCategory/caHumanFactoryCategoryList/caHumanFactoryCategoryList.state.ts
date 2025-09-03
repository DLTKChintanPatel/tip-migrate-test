// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaHumanFactoryCategoryList} from './caHumanFactoryCategoryList.component';

  name: "app.cahumanfactorycategory.cahumanfactorycategorylist";
  url: "/cahumanfactorycategorylist";
  component: CaHumanFactoryCategoryList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cahumanfactorycategorylist',
//   loadComponent: () => import('./cahumanfactorycategorylist.component').then(m => m.CaHumanFactoryCategoryList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cahumanfactorycategorylist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caHumanFactoryCategoryList')]);