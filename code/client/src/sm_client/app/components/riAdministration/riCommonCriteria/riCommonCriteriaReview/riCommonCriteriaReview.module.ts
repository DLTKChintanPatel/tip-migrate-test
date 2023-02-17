import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { RiCommonCriteriaReview } from "../RiCommonCriteriaReview/RiCommonCriteriaReview.component";
import { riCommonCriteriaReviewState } from "./riCommonCriteriaReview.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
          states: [
            riCommonCriteriaReviewState
          ]
        }),
    ],
    declarations: [ RiCommonCriteriaReview ],
})

class RiCommonCriteriaReviewModule { }

export { RiCommonCriteriaReviewModule };