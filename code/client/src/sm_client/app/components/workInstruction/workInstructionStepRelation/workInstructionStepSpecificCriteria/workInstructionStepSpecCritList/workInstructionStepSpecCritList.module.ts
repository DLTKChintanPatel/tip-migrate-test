import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkInstructionStepSpecCritListState } from './workInstructionStepSpecCritList.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        WorkInstructionStepSpecCritListState
      ]
    }),
  ],
  entryComponents: []
})
class WorkInstructionStepSpecCritListModule { }

export { WorkInstructionStepSpecCritListModule };