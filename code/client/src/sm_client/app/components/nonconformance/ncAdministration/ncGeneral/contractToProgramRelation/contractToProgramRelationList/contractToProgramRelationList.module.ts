import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { contractToProgramRelationListState } from ...;
import { ContractToProgramRelationList } from './contractToProgramRelationList.component';
import {GenericCodeMaintenanceListModule} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ContractToProgramRelationList]
})
class ContractToProgramRelationListModule { }

export { ContractToProgramRelationListModule };
