import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { apqTypeUiConfigApqIdentificationState } from './uiConfigApqIdentification.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        apqTypeUiConfigApqIdentificationState
      ]
    }),
  ],
  entryComponents: []
})
class ApqTypeUiConfigApqIdentificationModule { }

export { ApqTypeUiConfigApqIdentificationModule };
