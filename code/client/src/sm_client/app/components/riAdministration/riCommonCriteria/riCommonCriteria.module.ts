import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RiCommonCriteria } from "./riCommonCriteria.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RiCommonCriteriaUsageModule } from "./riCommonCriteriaUsage/riCommonCriteriaUsage.module";
import { RiCommonCriteriaQueryModule } from "./riCommonCriteriaQuery/riCommonCriteriaQuery.module";
import { RiCommonCriteriaListModule } from "./riCommonCriteriaList/riCommonCriteriaList.module";
import { RiCommonCriteriaDetailModule } from "./riCommonCriteriaDetail/riCommonCriteriaDetail.module";
// import { RiCommonCriteriaReviewModule } from './riCommonCriteria.component';

@NgModule({
    imports: [
      FormsModule,
      CommonModule,
      RiCommonCriteriaUsageModule,
      RiCommonCriteriaQueryModule,
      RiCommonCriteriaListModule,
      RiCommonCriteriaDetailModule,
      // RiCommonCriteriaReviewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ RiCommonCriteria ],
  })
  class RiCommonCriteriaModule { }

export { RiCommonCriteriaModule };