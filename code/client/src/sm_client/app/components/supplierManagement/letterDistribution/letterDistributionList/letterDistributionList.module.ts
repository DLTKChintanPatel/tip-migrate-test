import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { letterDistributionListState } from ...;
import { LetterDistributionListComponent } from "./letterDistributionList.component";
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GenericCodeMaintenanceListModule,],
  declarations: [ LetterDistributionListComponent ]
})
class LetterdistributionListModule { }

export { LetterdistributionListModule };
