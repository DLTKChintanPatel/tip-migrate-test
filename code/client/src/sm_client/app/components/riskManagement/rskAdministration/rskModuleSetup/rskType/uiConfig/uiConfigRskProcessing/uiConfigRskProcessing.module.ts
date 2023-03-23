import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { rskTypeUiConfigRskProcessingState } from "./uiConfigRskProcessing.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [ rskTypeUiConfigRskProcessingState ],
    }),
  ],
})
export class RskTypeUiConfigRskProcessingModule {}
