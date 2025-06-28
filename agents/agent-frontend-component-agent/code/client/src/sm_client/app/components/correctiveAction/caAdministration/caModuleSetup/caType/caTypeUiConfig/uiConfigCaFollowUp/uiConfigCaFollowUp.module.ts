import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeUiConfigCaFollowUpState } from "./uiConfigCaFollowUp.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTypeUiConfigCaFollowUpState
      ]
    }),
  ],
})
class caTypeUiConfigCaFollowUpModule { }

export { caTypeUiConfigCaFollowUpModule };
