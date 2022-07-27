import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { PartGroupToCommonCritQuery } from "./amPartGroupQuery.component";
import { partGroupToCommonCritQueryState } from "./amPartGroupQuery.state";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        partGroupToCommonCritQueryState
      ]
    }),
  ],
  declarations: [PartGroupToCommonCritQuery]
})
class PartGroupToCommonCritQueryModule { }

export { PartGroupToCommonCritQueryModule };
