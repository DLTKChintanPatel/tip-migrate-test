import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ipMasterRelationListState } from './ipMasterRelationList.state';
import { IpMasterRelationList } from './ipMasterRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        ipMasterRelationListState
      ]
    }),
  ],
  declarations: [IpMasterRelationList]
})
class IpMasterRelationListModule { }

export { IpMasterRelationListModule };
