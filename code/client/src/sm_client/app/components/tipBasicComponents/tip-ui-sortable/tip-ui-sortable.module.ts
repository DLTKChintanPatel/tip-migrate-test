import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipUiSortableComponent } from './tip-ui-sortable.component';



@NgModule({
  declarations: [
    TipUiSortableComponent
  ],
  imports: [
    CommonModule,
    DragDropModule
  ],
  exports: [
    TipUiSortableComponent
  ]
})
export class TipUiSortableModule { }
