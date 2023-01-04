import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { rskProcessReportTypeListState } from './rskProcessReportTypeList.state';
import { RskProcessReportTypeList } from './rskProcessReportTypeList.component';
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        rskProcessReportTypeListState
      ]
    }),
  ],
  declarations: [RskProcessReportTypeList]
})
class RskProcessReportTypeListModule { }

export { RskProcessReportTypeListModule };
