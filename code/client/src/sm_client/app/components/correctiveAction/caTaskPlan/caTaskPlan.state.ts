// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTaskPlanComponent } from "./caTaskPlan.component";

  name: "app.correctiveaction.cataskplan",
  url: "/cataskplan",
  component: CaTaskPlanComponent,
  params: {
	"currentLetter":  null,
	"fromState":      null,
	"screenReadOnly": null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cataskplan',
//   loadComponent: () => import('./cataskplan.component').then(m => m.CaTaskPlanComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cataskplan']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('CaTaskPlan')]);