import { NgModule } from '@angular/core';
import {TipTrimSpaceDirective } from './tipTrimSpace.directive';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [CommonModule],
  declarations: [TipTrimSpaceDirective],
  exports: [TipTrimSpaceDirective] 
})
export class TipTrimSpaceModule {}