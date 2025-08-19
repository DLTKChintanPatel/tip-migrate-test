import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RiCommonCriteria } from "./riCommonCriteria.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { riCommonCriteriaState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ RiCommonCriteria ],
  })
  class RiCommonCriteriaModule { }
  
