import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkInstructionStepSpecCritDetailState } from './workInstructionStepSpecCritDetail.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        WorkInstructionStepSpecCritDetailState
      ]
    }),
  ],
  
})
class WorkInstructionStepSpecCritDetailModule { }

export { WorkInstructionStepSpecCritDetailModule };
