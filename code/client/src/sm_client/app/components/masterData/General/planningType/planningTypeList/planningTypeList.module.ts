import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { planningTypeListState } from './planningTypeList.state';
import { PlanningTypeList } from './planningTypeList.component';
import { GridModule } from "../.././../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        planningTypeListState
      ]
    }),
  ],
  declarations: [PlanningTypeList]
})
class PlanningTypeListModule { }

export { PlanningTypeListModule };
