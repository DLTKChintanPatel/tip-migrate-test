import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { WorkInstructionSpecificInstructionsListComponent } from "./workInstructionSpecificInstructionsList.component";
import { WorkInstructionSpecificInstructionsListState } from "./workInstructionSpecificInstructionsList.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";



@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      //child modules
      UIRouterModule.forChild({
        states: [
            WorkInstructionSpecificInstructionsListState
        ]
      }),
    ],
    declarations: [WorkInstructionSpecificInstructionsListComponent]
  })

class WorkInstructionSpecificInstructionsListModule { }

export { WorkInstructionSpecificInstructionsListModule };
