import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { tmPersonnelClassListState } from './tmPersonnelClassList.state';
import { TmPersonnelClassList } from './tmPersonnelClassList.component';
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        tmPersonnelClassListState
      ]
    }),
  ],
  declarations: [TmPersonnelClassList]
})
class TmPersonnelClassListModule { }

export { TmPersonnelClassListModule };
