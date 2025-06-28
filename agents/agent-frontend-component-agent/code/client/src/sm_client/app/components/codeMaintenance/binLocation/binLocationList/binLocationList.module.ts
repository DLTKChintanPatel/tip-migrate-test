import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { BinLocationListState } from './binLocationList.state';
import { BinLocationList } from './binLocationList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        BinLocationListState
      ]
    }),
  ],
  declarations: [BinLocationList]
})
class BinLocationListModule { }

export { BinLocationListModule };