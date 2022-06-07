import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { findingCodeListState } from './findingCodeList.state';
import { FindingCodeList } from './findingCodeList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        findingCodeListState
      ]
    }),
  ],
  declarations: [FindingCodeList]
})
class FindingCodeListModule { }

export { FindingCodeListModule };
