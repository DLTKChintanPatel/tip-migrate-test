import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { snProcessReportTypeListState } from './snProcessReportTypeList.state';
import { SnProcessReportTypeList } from './snProcessReportTypeList.component';
import {GridModule} from "../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        snProcessReportTypeListState
      ]
    }),
  ],
  declarations: [SnProcessReportTypeList]
})
class SnProcessReportTypeListModule { }

export { SnProcessReportTypeListModule };
