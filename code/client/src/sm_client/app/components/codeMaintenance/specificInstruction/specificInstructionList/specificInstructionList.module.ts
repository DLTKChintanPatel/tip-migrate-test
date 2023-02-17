// LINT_TAG 5F0A4AD5B563E2D00259A84386FBD3E573CF351EA3721AFD6DEDDE2C918F83B4
'use strict';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { SpecificInstructionListComponent } from "./specificInstructionList.component";
import { specificInstructionListState } from "./specificInstructionList.state";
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
            specificInstructionListState
        ]
      }),
    ],
    declarations: [SpecificInstructionListComponent]
  })

class SpecificInstructionListModule { }

export { SpecificInstructionListModule };
