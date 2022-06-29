import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { titleOccupationListState } from './titleOccupationList.state';
import { TitleOccupationList } from './titleOccupationList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        titleOccupationListState
      ]
    }),
  ],
  declarations: [TitleOccupationList]
})
class TitleOccupationListModule { }

export { TitleOccupationListModule };
