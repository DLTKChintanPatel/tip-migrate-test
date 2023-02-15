import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { cmTypeUiConfigCmProcessingState } from "./uiConfigCmProcessing.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        cmTypeUiConfigCmProcessingState
      ]
    }),
  ],
  entryComponents: []
})
class CmTypeUiConfigCmProcessingModule { }

export { CmTypeUiConfigCmProcessingModule };
