import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { RiCommonCriteria } from "./riCommonCriteria.component";
import { riCommonCriteriaState } from "./riCommonCriteria.state";
import { RiCommonCriteriaUsageModule } from "./riCommonCriteriaUsage/riCommonCriteriaUsage.module";
import { RiCommonCriteriaQueryModule } from "./riCommonCriteriaQuery/riCommonCriteriaQuery.module";
import { RiCommonCriteriaListModule } from "./riCommonCriteriaList/riCommonCriteriaList.module";
import { RiCommonCriteriaDetailModule } from "./riCommonCriteriaDetail/riCommonCriteriaDetail.module";
import { RiCommonCriteriaReviewModule } from "./riCommonCriteriaReview/riCommonCriteriaReview.module";

@NgModule({
    imports: [
      FormsModule,
      CommonModule,
      RiCommonCriteriaUsageModule,
      RiCommonCriteriaQueryModule,
      RiCommonCriteriaListModule,
      RiCommonCriteriaDetailModule,
      RiCommonCriteriaReviewModule,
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