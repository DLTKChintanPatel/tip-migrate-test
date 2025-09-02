// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SmCurrentRatingComponent } from "../../../supplierMaster/smCurrentRating/smCurrentRating.component";

    name: "app.suppliercategory.suppliercategoryuiconfig.currentrating",
    url: "/currentrating",
    component: SmCurrentRatingComponent,
  };
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'currentrating',
//   loadComponent: () => import('./suppliercategoryuiconfigcurrentrating.component').then(m => m.SmCurrentRatingComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/currentrating']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('supplierCategoryUiConfigCurrentRating')]);