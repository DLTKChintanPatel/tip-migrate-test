// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { OperationCodeSkillLevelRelationComponent } from "src/sm_client/app/components/codeMaintenance/operationCode/operationCodeSkillLevelRelation/operationCodeSkillLevelRelation.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeskilllevelrelation",
  url: "/mdmanufacturingplanoperationcodeskilllevelrelation",
  component: OperationCodeSkillLevelRelationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanoperationcodeskilllevelrelation',
//   loadComponent: () => import('./mdmanufacturingplanoperationcodeskilllevelrelation.component').then(m => m.OperationCodeSkillLevelRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanoperationcodeskilllevelrelation'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanOperationCodeSkillLevelRelation')])