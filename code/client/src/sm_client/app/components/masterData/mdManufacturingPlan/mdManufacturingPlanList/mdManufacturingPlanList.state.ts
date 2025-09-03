// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { MdManufacturingPlanListComponent } from "./mdManufacturingPlanList.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanlist";
  url: "/mdmanufacturingplanlist";
  component: MdManufacturingPlanListComponent,
  params: {
    "data": null
  }
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanlist',
//   loadComponent: () => import('./mdmanufacturingplanlist.component').then(m => m.MdManufacturingPlanListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanList')])