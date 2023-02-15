import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipRiTraceSelectComponent } from './tipRiTraceSelect.component';
import { FormsModule } from '@angular/forms';
import { GridModule } from '../../tipBasicComponents/grid/grid.module';

@NgModule({
  declarations: [
    TipRiTraceSelectComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    GridModule
  ],
  exports: [
    TipRiTraceSelectComponent
  ]
})
export class TipRiTraceSelectModule { }
