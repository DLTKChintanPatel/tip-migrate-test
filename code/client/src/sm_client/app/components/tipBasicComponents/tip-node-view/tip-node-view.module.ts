import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipNodeViewComponent  } from './tip-node-view.component';

@NgModule({
  declarations: [
    TipNodeViewComponent
  ],
  imports: [
    CommonModule
    ],
  exports: [
    TipNodeViewComponent
  ]
})
export class TipNodeViewModule { }
