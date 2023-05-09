import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { workInstructionSpecCritReviewState } from "./workInstructionSpecCritReview.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        workInstructionSpecCritReviewState
      ]
    }),
  ],
  entryComponents: []
})
class WorkInstructionSpecCritReviewModule { }

export { WorkInstructionSpecCritReviewModule };
