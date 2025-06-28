import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { caProcessReportTypeListState } from './caProcessReportTypeList.state';
import { CaProcessReportTypeList } from './caProcessReportTypeList.component';
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        caProcessReportTypeListState
      ]
    }),
  ],
  declarations: [CaProcessReportTypeList]
})
class CaProcessReportTypeListModule { }

export { CaProcessReportTypeListModule };
