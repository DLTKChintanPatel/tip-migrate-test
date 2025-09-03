// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaHumanFactoryCategoryFormView} from './caHumanFactoryCategoryFormView.component';

  name: "app.cahumanfactorycategory.cahumanfactorycategoryformview";
  url: "/cahumanfactorycategoryformview";
  component: CaHumanFactoryCategoryFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cahumanfactorycategoryformview',
//   loadComponent: () => import('./cahumanfactorycategoryformview.component').then(m => m.CaHumanFactoryCategoryFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cahumanfactorycategoryformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caHumanFactoryCategoryFormView')]);