import { NgModule } from '@angular/core';
import {TrimSpaceDirective } from './trimSpace.directive';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [CommonModule],
  declarations: [TrimSpaceDirective], // Declare the directive
  exports: [TrimSpaceDirective] // Export the directive to make it reusable
})
export class TrimSpaceModule {}