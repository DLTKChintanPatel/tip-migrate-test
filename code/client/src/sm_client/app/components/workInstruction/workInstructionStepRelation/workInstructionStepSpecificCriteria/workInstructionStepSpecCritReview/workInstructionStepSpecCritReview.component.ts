import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkInstructionStepSpecCritReviewState } from './workInstructionStepSpecCritReview.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        WorkInstructionStepSpecCritReviewState
      ]
    }),
  ],
  entryComponents: []
})
class WorkInstructionStepSpecCritReviewModule { }

export { WorkInstructionStepSpecCritReviewModule };