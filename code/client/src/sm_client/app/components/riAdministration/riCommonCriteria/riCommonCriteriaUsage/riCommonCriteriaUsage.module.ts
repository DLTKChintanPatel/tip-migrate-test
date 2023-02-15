import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { RiCommonCriteriaUsage } from "./riCommonCriteriaUsage.component";
import { riCommonCriteriaUsageState } from "./riCommonCriteriaUsage.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
      CommonModule,
      GridModule,
      UIRouterModule.forChild({
          states: [
            riCommonCriteriaUsageState
          ]
        }),
    ],
    declarations: [ RiCommonCriteriaUsage ],
  })
  class RiCommonCriteriaUsageModule { }
  
  export { RiCommonCriteriaUsageModule };