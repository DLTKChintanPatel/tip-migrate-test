import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { dataSegmentListState } from './dataSegmentList.state';
import { DataSegmentList } from './dataSegmentList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        dataSegmentListState
      ]
    }),
  ],
  declarations: [DataSegmentList]
})
class DataSegmentListModule { }

export { DataSegmentListModule };
