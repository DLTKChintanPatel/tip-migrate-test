// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TestInspectCreateComponent } from "./testInspectCreate.component";

    name: "app.testinspect.testinspectcreate";
    url: "/testinspectcreate";
    component: TestInspectCreateComponent, 
    params: {
        'ncsn':     null,
        'ncNumber': null,
        'ncStatus': null
    }
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'testinspectcreate',
//   loadComponent: () => import('./testinspectcreate.component').then(m => m.TestInspectCreateComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/testinspectcreate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('testInspectCreate')]);