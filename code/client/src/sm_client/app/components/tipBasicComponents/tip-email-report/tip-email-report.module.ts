import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipEmailReportComponent } from './tip-email-report.component';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    TipEmailReportComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    TipEmailReportComponent
  ]
})
export class TipEmailReportModule { }
