import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { mdCategoryCodeListState } from './mdCategoryCodeList.state';
import { MDCategoryCodeList } from './mdCategoryCodeList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        mdCategoryCodeListState
      ]
    }),
  ],
  declarations: [MDCategoryCodeList]
})
class MDCategoryCodeListModule { }

export { MDCategoryCodeListModule };
