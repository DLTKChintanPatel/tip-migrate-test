import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { WorkInstructionStepSpecCritReviewState } from './workInstructionStepSpecCritReview.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  
})
class WorkInstructionStepSpecCritReviewModule { }

export { WorkInstructionStepSpecCritReviewModule };