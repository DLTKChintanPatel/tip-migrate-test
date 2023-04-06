import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { workInstructionSpecCritListState } from "./workInstructionSpecCritList.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        workInstructionSpecCritListState
      ]
    }),
  ],
  entryComponents: []
})
class WorkInstructionSpecCritListModule { }

export { WorkInstructionSpecCritListModule };
