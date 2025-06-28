import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { IpCommonCriteriaReview } from "./ipCommonCriteriaReview.component";
import { ipCommonCriteriaReviewState } from "./ipCommonCriteriaReview.state";
import { DxHtmlEditorModule } from "devextreme-angular";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    DxHtmlEditorModule,
    UIRouterModule.forChild({
      states: [
        ipCommonCriteriaReviewState
      ]
    }),
  ],
  declarations: [IpCommonCriteriaReview]
})
class IpCommonCriteriaReviewModule { }

export { IpCommonCriteriaReviewModule };
