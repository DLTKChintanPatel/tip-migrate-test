import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { apqProcessReportTypeListState } from './apqProcessReportTypeList.state';
import { ApqProcessReportTypeList } from './apqProcessReportTypeList.component';
import {GenericCodeMaintenanceListModule} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        apqProcessReportTypeListState
      ]
    }),
  ],
  declarations: [ApqProcessReportTypeList]
})
class ApqProcessReportTypeListModule { }

export { ApqProcessReportTypeListModule };
