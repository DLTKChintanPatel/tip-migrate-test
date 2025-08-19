import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { WorkInstructionSpecificInstructionsListComponent } from "./workInstructionSpecificInstructionsList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { WorkInstructionSpecificInstructionsListState } from ...;
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";



@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      //child modules
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [WorkInstructionSpecificInstructionsListComponent]
  })

class WorkInstructionSpecificInstructionsListModule { }

export { WorkInstructionSpecificInstructionsListModule };
