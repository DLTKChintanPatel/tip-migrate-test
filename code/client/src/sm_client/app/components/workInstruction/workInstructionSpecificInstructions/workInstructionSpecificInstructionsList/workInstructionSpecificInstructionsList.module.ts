import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
//, MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
// MIGRATION: State files will be converted to Angular Router routes
// 
//, MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { WorkInstructionSpecificInstructionsListComponent } from './workInstructionSpecificInstructionsList.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        //child modules
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
   path: '',
    component: WorkInstructionSpecificInstructionsListComponent,
  }
]),
    ],
    declarations: [
        WorkInstructionSpecificInstructionsListComponent
    ],
})

class WorkInstructionSpecificInstructionsListModule { }

export { WorkInstructionSpecificInstructionsListModule };
