import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TmPersonnelTypeListState } from './tmPersonnelTypeList.state';
import { TmPersonnelTypeList } from './tmPersonnelTypeList.component';
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        TmPersonnelTypeListState
      ]
    }),
  ],
  declarations: [TmPersonnelTypeList]
})
class TmPersonnelTypeListModule { }

export { TmPersonnelTypeListModule };