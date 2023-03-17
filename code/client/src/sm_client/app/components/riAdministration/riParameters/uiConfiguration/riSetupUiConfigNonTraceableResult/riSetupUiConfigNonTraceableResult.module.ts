import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { riSetupUiConfigNonTraceableResultState } from "./riSetupUiConfigNonTraceableResult.state";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        riSetupUiConfigNonTraceableResultState
      ]
    }),
  ],
})
class RiSetupUiConfigNonTraceableResultStateModule { }

export { RiSetupUiConfigNonTraceableResultStateModule };
