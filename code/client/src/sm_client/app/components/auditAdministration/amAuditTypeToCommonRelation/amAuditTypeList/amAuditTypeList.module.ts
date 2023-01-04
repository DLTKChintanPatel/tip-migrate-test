import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { amAuditTypeListState } from './amAuditTypeList.state';
import { AmAuditTypeList } from './amAuditTypeList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        amAuditTypeListState
      ]
    }),
  ],
  declarations: [AmAuditTypeList]
})
class AmAuditTypeListModule { }

export { AmAuditTypeListModule };
