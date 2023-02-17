import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeUiConfigCaIdentificationState } from "./uiConfigCaIdentification.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTypeUiConfigCaIdentificationState
      ]
    }),
  ],
})
class caTypeUiConfigCaIdentificationModule { }

export { caTypeUiConfigCaIdentificationModule };
