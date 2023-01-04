import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { tmJobTypeListState } from './tmJobTypeList.state';
import { TmJobTypeList } from './tmJobTypeList.component';
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        tmJobTypeListState
      ]
    }),
  ],
  declarations: [TmJobTypeList]
})
class TmJobTypeListModule { }

export { TmJobTypeListModule };
