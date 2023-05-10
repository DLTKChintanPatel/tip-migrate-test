import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { workInstructionSpecCritUsageState } from "./workInstructionSpecCritUsage.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        workInstructionSpecCritUsageState
      ]
    }),
  ],
  entryComponents: []
})
class WorkInstructionSpecCritUsageModule { }

export { WorkInstructionSpecCritUsageModule };
