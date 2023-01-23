import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { letterDistributionState } from "./letterDistribution.state";
import { LetterDistributionComponent } from "./letterDistribution.component";
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { LetterDistributionFormViewModule } from "./letterDistributionFormView/letterDistributionFormView.module";
import { LetterdistributionQueryModule } from "./letterDistributionQuery/letterDistributionQuery.module";
import { LetterdistributionListModule } from "./letterDistributionList/letterDistributionList.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
          letterDistributionState
        ]
      }),
      GenericCodeMaintenanceModule,
      GenericCodeMaintenanceHeaderButtonRowModule,
      GenericCodeMaintenanceTabsModule,
      LetterdistributionQueryModule,
      LetterdistributionListModule,
      LetterDistributionFormViewModule,
    ],
    declarations: [ LetterDistributionComponent ],
})

class LetterDistributionModule {}

export { LetterDistributionModule };