import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { letterDistributionListState } from "./letterDistributionList.state";
import { LetterDistributionListComponent } from "./letterDistributionList.component";
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    UIRouterModule.forChild({
      states: [
        letterDistributionListState
      ]
    }),
    GenericCodeMaintenanceListModule,
  ],
  declarations: [ LetterDistributionListComponent ]
})
class LetterdistributionListModule { }

export { LetterdistributionListModule };
