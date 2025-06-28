import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { chTypeUiConfigClosureState } from "./chTypeUiConfigClosure.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        chTypeUiConfigClosureState
      ]
    }),
  ],
})
class ChTypeUiConfigClosureModule { }

export { ChTypeUiConfigClosureModule };
