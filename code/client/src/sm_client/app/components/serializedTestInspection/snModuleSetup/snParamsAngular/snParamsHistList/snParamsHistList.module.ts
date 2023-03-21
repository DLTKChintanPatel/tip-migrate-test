import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { SnParamsList } from "./snParamsList.component";
import { snParamsListState } from "./snParamsList.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      UIRouterModule.forChild({
        states: [
            snParamsListState
        ]
      })
    ],
    declarations: [ SnParamsList ],
  })
  class SnParamsListModule { }
  
  export { SnParamsListModule };