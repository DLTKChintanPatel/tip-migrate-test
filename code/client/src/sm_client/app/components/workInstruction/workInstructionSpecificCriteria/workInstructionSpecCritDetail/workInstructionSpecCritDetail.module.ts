import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { workInstructionSpecCritDetailState } from "./workInstructionSpecCritDetail.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        workInstructionSpecCritDetailState
      ]
    }),
  ],
  entryComponents: []
})
class WorkInstructionSpecCritDetailModule { }

export { WorkInstructionSpecCritDetailModule };
