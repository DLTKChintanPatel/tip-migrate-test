import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { TipOperationUpdateFormComponent } from './tipOperationUpdateForm.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  declarations: [
    TipOperationUpdateFormComponent
  ],
  imports: [
    CommonModule,
    GridModule
    ],
  exports: [
    TipOperationUpdateFormComponent
  ],})
export class TipOperationUpdateFormModule {}
