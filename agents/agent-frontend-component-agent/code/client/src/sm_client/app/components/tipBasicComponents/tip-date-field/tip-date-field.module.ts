import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipDateFieldComponent } from './tip-date-field.component';
import { DxDateBoxModule } from 'devextreme-angular';



@NgModule({
  declarations: [
    TipDateFieldComponent
  ],
  imports: [
    CommonModule,
    DxDateBoxModule
  ],
  exports: [
    TipDateFieldComponent
  ]
})
export class TipDateFieldModule { }
