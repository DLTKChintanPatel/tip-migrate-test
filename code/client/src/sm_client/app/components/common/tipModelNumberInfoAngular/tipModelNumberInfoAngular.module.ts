import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipModelNumberInfoAngularComponent } from './tipModelNumberInfoAngular.component';
import { GridModule } from '../../tipBasicComponents/grid/grid.module';

@NgModule({
  declarations: [
    TipModelNumberInfoAngularComponent
  ],
  imports: [
    CommonModule,
    GridModule
  ],
  exports: [
    TipModelNumberInfoAngularComponent
  ]
})
export class TipModelNumberInfoAngularModule { }
