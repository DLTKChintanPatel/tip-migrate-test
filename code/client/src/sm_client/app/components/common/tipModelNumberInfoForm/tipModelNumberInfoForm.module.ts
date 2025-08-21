import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { TipModelNumberInfoFormComponent } from './tipModelNumberInfoForm.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  declarations: [
    TipModelNumberInfoFormComponent
  ],
  imports: [
    CommonModule,
    GridModule
    ],
  exports: [
    TipModelNumberInfoFormComponent
  ],})
export class TipModelNumberInfoFormModule {}
