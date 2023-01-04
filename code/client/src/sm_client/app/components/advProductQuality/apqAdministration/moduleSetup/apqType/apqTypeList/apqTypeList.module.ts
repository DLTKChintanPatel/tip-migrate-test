import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { apqTypeListState } from './apqTypeList.state';
import { ApqTypeList } from './apqTypeList.component';
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        apqTypeListState
      ]
    }),
  ],
  declarations: [ApqTypeList]
})
class ApqTypeListModule { }

export { ApqTypeListModule };
