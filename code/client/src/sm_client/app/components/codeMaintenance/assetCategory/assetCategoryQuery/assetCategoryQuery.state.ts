// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetCategoryQuery} from './assetCategoryQuery.component';

  name: "app.codemaintenance.assetcategory.assetcategoryquery",
  url: "/assetcategoryquery",
  component: AssetCategoryQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetcategoryquery',
//   loadComponent: () => import('./assetcategoryquery.component').then(m => m.AssetCategoryQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetcategoryquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetCategoryQuery')]);