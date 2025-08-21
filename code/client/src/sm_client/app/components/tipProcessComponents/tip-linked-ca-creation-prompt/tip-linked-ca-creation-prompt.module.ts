import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { TipLinkedCaCreationPromptComponent } from './tip-linked-ca-creation-prompt.component';
import { GridModule } from '../../tipBasicComponents/grid/grid.module';

@NgModule({
  declarations: [
    TipLinkedCaCreationPromptComponent
  ],
  imports: [
    CommonModule,
    GridModule
    ],
  exports: [
    TipLinkedCaCreationPromptComponent
  ]
,})
export class TipLinkedCaCreationPromptModule {}
