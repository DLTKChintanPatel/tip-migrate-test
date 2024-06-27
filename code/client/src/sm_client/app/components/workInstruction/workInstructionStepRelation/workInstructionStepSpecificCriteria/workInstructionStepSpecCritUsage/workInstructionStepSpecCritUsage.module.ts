import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkInstructionStepSpecCritUsageState } from './workInstructionStepSpecCritUsage.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        WorkInstructionStepSpecCritUsageState
      ]
    }),
  ],
  
})
class WorkInstructionStepSpecCritUsageModule { }

export { WorkInstructionStepSpecCritUsageModule };