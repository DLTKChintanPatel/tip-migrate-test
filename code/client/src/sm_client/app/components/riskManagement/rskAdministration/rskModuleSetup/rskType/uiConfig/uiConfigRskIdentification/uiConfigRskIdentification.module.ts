import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { rskTypeUiConfigRskIdentificationState } from "./uiConfigRskIdentification.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [ rskTypeUiConfigRskIdentificationState ],
    }),
  ],
})
export class RskTypeUiConfigRskIdentificationModule {}
