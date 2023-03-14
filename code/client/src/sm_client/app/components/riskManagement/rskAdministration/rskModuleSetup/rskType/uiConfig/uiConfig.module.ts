import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { LanguageOptionsModule } from "src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module";
import { RskTypeUiConfigComponent } from "./uiConfig.component";
import { rskTypeUiConfigState } from "./uiConfig.state";
import { RskTypeUiConfigRskClosureModule } from "./uiConfigRskClosure/uiConfigRskClosure.module";
import { RskTypeUiConfigRskIdentificationModule } from "./uiConfigRskIdentification/uiConfigRskIdentification.module";
import { RskTypeUiConfigRskProcessingModule } from "./uiConfigRskProcessing/uiConfigRskProcessing.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
    RskTypeUiConfigRskIdentificationModule,
    RskTypeUiConfigRskProcessingModule,
    RskTypeUiConfigRskClosureModule,
    UIRouterModule.forChild({
      states: [ rskTypeUiConfigState ],
    }),
  ],
  declarations: [ RskTypeUiConfigComponent ],
})
export class RskTypeUiConfigModule {}
