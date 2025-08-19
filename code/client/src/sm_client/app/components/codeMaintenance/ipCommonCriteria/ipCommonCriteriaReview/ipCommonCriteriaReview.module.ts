import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { IpCommonCriteriaReview } from "./ipCommonCriteriaReview.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { ipCommonCriteriaReviewState } from ...;
import { DxHtmlEditorModule } from "devextreme-angular";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [IpCommonCriteriaReview]
})
class IpCommonCriteriaReviewModule { }

export { IpCommonCriteriaReviewModule };
