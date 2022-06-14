import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { causeCodeListState } from './causeCodeList.state';
import { CauseCodeList } from './causeCodeList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        causeCodeListState
      ]
    }),
  ],
  declarations: [CauseCodeList]
})
class CauseCodeListModule { }

export { CauseCodeListModule };
