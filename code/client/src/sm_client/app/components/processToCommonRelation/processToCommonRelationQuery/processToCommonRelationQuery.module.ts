import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { processToCommonRelationQueryState } from './processToCommonRelationQuery.state';
import { ProcessToCommonRelationQuery } from './processToCommonRelationQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        processToCommonRelationQueryState
      ]
    }),
  ],
  declarations: [ProcessToCommonRelationQuery]
})
class ProcessToCommonRelationQueryModule { }

export { ProcessToCommonRelationQueryModule };
