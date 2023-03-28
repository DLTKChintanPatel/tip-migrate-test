import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeUiConfigCaClosureState } from "./uiConfigCaClosure.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTypeUiConfigCaClosureState
      ]
    }),
  ],
})
class caTypeUiConfigCaClosureModule { }

export { caTypeUiConfigCaClosureModule };
