import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RiCommonCriteriaList } from "./riCommonCriteriaList.component";
import { riCommonCriteriaListState } from "./riCommonCriteriaList.state";

@NgModule({
    imports: [
      CommonModule,
      GridModule,
      UIRouterModule.forChild({
          states: [
            riCommonCriteriaListState
          ]
        }),
    ],
    declarations: [ RiCommonCriteriaList ],
})

class RiCommonCriteriaListModule { }

export { RiCommonCriteriaListModule };