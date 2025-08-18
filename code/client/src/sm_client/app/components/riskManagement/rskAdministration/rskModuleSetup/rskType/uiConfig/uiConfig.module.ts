import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { LanguageOptionsModule } from "src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module";
import { RskTypeUiConfigComponent } from "./uiConfig.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { rskTypeUiConfigState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ RskTypeUiConfigComponent ],
})
export class RskTypeUiConfigModule {}
