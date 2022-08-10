import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ncProcessReportTypeListState } from './ncProcessReportTypeList.state';
import { NcProcessReportTypeList } from './ncProcessReportTypeList.component';
import {GridModule} from "../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        ncProcessReportTypeListState
      ]
    }),
  ],
  declarations: [NcProcessReportTypeList]
})
class NcProcessReportTypeListModule { }

export { NcProcessReportTypeListModule };
