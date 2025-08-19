// LINT_TAG 5F0A4AD5B563E2D00259A84386FBD3E573CF351EA3721AFD6DEDDE2C918F83B4
'use strict';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { SpecificInstructionListComponent } from "./specificInstructionList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { specificInstructionListState } from ...;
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
    declarations: [SpecificInstructionListComponent]
  })

class SpecificInstructionListModule { }

export { SpecificInstructionListModule };
