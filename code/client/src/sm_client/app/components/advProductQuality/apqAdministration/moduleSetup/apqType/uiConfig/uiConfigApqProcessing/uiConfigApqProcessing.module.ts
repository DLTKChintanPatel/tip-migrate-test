import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { apqTypeUiConfigApqProcessingState } from './uiConfigApqProcessing.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        apqTypeUiConfigApqProcessingState
      ]
    }),
  ],
  
})
class ApqTypeUiConfigApqProcessingModule { }

export { ApqTypeUiConfigApqProcessingModule };
