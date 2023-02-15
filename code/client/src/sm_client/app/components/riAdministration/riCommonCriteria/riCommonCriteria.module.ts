import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { RiCommonCriteria } from "./riCommonCriteria.component";
import { riCommonCriteriaState } from "./riCommonCriteria.state";
import { RiCommonCriteriaUsageModule } from "./riCommonCriteriaUsage/riCommonCriteriaUsage.module";

@NgModule({
    imports: [
      FormsModule,
      CommonModule,
      RiCommonCriteriaUsageModule,
      UIRouterModule.forChild({
          states: [
            riCommonCriteriaState
          ]
        }),
    ],
    declarations: [ RiCommonCriteria ],
  })
  class RiCommonCriteriaModule { }
  
  export { RiCommonCriteriaModule };