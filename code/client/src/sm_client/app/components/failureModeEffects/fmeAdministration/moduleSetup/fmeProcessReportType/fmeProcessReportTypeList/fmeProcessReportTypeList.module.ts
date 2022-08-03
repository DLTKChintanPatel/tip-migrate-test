import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { fmeProcessReportTypeListState } from './fmeProcessReportTypeList.state';
import { FmeProcessReportTypeList } from './fmeProcessReportTypeList.component';
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        fmeProcessReportTypeListState
      ]
    }),
  ],
  declarations: [FmeProcessReportTypeList]
})
class FmeProcessReportTypeListModule { }

export { FmeProcessReportTypeListModule };
