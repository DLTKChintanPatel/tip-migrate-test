import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { apqTypeUiConfigApqClosureState } from './uiConfigApqClosure.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        apqTypeUiConfigApqClosureState
      ]
    }),
  ],
  entryComponents: []
})
class ApqTypeUiConfigApqClosureModule { }

export { ApqTypeUiConfigApqClosureModule };
