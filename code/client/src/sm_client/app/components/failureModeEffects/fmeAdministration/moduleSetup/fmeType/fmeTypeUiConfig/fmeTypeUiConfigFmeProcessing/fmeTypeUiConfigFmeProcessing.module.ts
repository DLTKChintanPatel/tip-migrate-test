import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { fmeTypeUiConfigFmeProcessingState } from './fmeTypeUiConfigFmeProcessing.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        fmeTypeUiConfigFmeProcessingState
      ]
    }),
  ],
  entryComponents: []
})
class FmeTypeUiConfigFmeProcessingModule { }

export { FmeTypeUiConfigFmeProcessingModule };
