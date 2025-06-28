import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { chProcessReportTypeListState } from './chProcessReportTypeList.state';
import { ChProcessReportTypeList } from './chProcessReportTypeList.component';
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        chProcessReportTypeListState
      ]
    }),
  ],
  declarations: [ChProcessReportTypeList]
})
class ChProcessReportTypeListModule { }

export { ChProcessReportTypeListModule };
