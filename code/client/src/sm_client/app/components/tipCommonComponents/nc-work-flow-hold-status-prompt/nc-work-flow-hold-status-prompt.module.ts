import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NcWorkFlowHoldStatusPromptComponent } from './nc-work-flow-hold-status-prompt.component';
import { GridModule } from '../../tipBasicComponents/grid/grid.module';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    NcWorkFlowHoldStatusPromptComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    GridModule
  ],
  exports: [
    NcWorkFlowHoldStatusPromptComponent
  ]
})
export class NcWorkFlowHoldStatusPromptModule { }
