import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RicommoncriteriaqueryModule } from "./riCommonCriteriaQuery/riCommonCriteriaQuery.module";
import { RicommoncriterialistModule } from "./riCommonCriteriaList/riCommonCriteriaList.module";
import { RicommoncriteriadetailModule } from "./riCommonCriteriaDetail/riCommonCriteriaDetail.module";
import { RiCommonCriteria } from './riCommonCriteria.component';
// import { RiCommonCriteriaReviewModule } from './riCommonCriteria.component';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        RicommoncriteriaqueryModule,
        RicommoncriterialistModule,
        RicommoncriteriadetailModule,
        // RiCommonCriteriaReviewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    children: []
  }
]),
        RiCommonCriteria
    ],
})
  class RiCommonCriteriaModule { }

export { RiCommonCriteriaModule };