// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { SpecificCriteriaList } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component';

  name: "app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritlist",
  url: "/workinstructionspeccritlist",
  component: SpecificCriteriaList,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workinstructionspeccritlist',
//   loadComponent: () => import('./workinstructionspeccritlist.component').then(m => m.SpecificCriteriaList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workinstructionspeccritlist'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workInstructionSpecCritList')])