import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { mdTaskCodeListState } from './mdTaskCodeList.state';
import { MdTaskCodeList } from './mdTaskCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { DxRadioGroupModule } from "devextreme-angular";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    DxRadioGroupModule,
    UIRouterModule.forChild({
      states: [
        mdTaskCodeListState
      ]
    }),
  ],
  declarations: [MdTaskCodeList]
})
class MdTaskCodeListModule { }

export { MdTaskCodeListModule };
