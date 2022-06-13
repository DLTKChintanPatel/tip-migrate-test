import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { criteriaStatusListState } from './criteriaStatusList.state';
import { CriteriaStatusList } from './criteriaStatusList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        criteriaStatusListState
      ]
    }),
  ],
  declarations: [CriteriaStatusList]
})
class CriteriaStatusListModule { }

export { CriteriaStatusListModule };
