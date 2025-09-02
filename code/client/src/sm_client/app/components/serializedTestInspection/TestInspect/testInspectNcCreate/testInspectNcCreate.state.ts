// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SfeTestInspectNcCreateComponent } from "../../../shopFloorExecution/sfeTestInspect/sfeTestInspectNcCreate/sfeTestInspectNcCreate.component";

    name: 'app.testinspect.testinspectnccreate',
    url:  '/testinspectnccreate',
    component: SfeTestInspectNcCreateComponent,
    params: {
      "accessType": null,
      "data": null,
    },
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'testinspectnccreate',
//   loadComponent: () => import('./testinspectionnccreate.component').then(m => m.SfeTestInspectNcCreateComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/testinspectnccreate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('testInspectionNcCreate')]);