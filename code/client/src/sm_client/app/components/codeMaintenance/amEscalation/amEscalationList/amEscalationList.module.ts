import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { amEscalationListState } from ...;
import { AmEscalationList } from './amEscalationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { AmEscalationQueryModule } from "../amEscalationQuery/amEscalationQuery.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    AmEscalationQueryModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [AmEscalationList]
})
class AmEscalationListModule { }

export { AmEscalationListModule };
