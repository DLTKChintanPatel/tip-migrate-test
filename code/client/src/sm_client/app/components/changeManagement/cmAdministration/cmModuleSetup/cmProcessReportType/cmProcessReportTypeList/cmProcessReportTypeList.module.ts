import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { cmProcessReportTypeListState } from './cmProcessReportTypeList.state';
import { CmProcessReportTypeList } from './cmProcessReportTypeList.component';
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        cmProcessReportTypeListState
      ]
    }),
  ],
  declarations: [CmProcessReportTypeList]
})
class CmProcessReportTypeListModule { }

export { CmProcessReportTypeListModule };
