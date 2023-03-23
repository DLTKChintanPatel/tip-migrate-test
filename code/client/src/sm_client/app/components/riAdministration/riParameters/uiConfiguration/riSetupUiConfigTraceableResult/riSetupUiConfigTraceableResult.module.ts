import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { riSetupUiConfigTraceableResultState } from "./riSetupUiConfigTraceableResult.state";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        riSetupUiConfigTraceableResultState
      ]
    }),
  ],
})
class RiSetupUiConfigTraceableResultModule { }

export { RiSetupUiConfigTraceableResultModule };
