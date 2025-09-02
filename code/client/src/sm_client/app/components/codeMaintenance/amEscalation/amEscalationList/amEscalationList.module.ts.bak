import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { AmEscalationQueryModule } from '../amEscalationQuery/amEscalationQuery.module';

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        AmEscalationQueryModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./amEscalationList').then(m => m.Component)
  }
]),
        AmEscalationList
    ],
})
class AmEscalationListModule { }

export { AmEscalationListModule };
