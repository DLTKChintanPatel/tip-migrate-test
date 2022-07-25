import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { amAuditTypeToCommonRelationListState } from './amAuditTypeToCommonRelationList.state';
import { AmAuditTypeToCommonRelationList } from './amAuditTypeToCommonRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        amAuditTypeToCommonRelationListState
      ]
    }),
  ],
  declarations: [AmAuditTypeToCommonRelationList]
})
class AmAuditTypeToCommonRelationListModule { }

export { AmAuditTypeToCommonRelationListModule };
