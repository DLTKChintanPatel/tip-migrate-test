import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipUiSortableComponent  } from './tip-ui-sortable.component';

@NgModule({
  declarations: [
    TipUiSortableComponent
  ],
  imports: [
    CommonModule
    ],
  exports: [
    TipUiSortableComponent
  ]
})
export class TipUiSortableModule { }
