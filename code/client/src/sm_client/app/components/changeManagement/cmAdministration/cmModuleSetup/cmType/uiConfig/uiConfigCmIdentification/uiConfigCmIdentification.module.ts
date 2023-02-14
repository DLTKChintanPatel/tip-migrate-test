import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { cmTypeUiConfigCmIdentificationState } from "./uiConfigCmIdentification.state";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        cmTypeUiConfigCmIdentificationState
      ]
    }),
  ],
  entryComponents: []
})
class CmTypeUiConfigCmIdentificationModule { }

export { CmTypeUiConfigCmIdentificationModule };
