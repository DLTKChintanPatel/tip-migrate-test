import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { defectLocationListState } from './defectLocationList.state';
import { DefectLocationList } from './defectLocationList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        defectLocationListState
      ]
    }),
  ],
  declarations: [DefectLocationList]
})
class DefectLocationListModule { }

export { DefectLocationListModule };
