import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { LanguageOptionsModule } from "src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module";
import { CmTypeUiConfig } from "./uiConfig.component";
import { cmTypeUiConfigState } from "./uiConfig.state";
import { CmTypeUiConfigCmClosureModule } from "./uiConfigCmClosure/uiConfigCmClosure.module";
import { CmTypeUiConfigCmIdentificationModule } from "./uiConfigCmIdentification/uiConfigCmIdentification.module";
import { CmTypeUiConfigCmProcessingModule } from "./uiConfigCmProcessing/uiConfigCmProcessing.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
    UIRouterModule.forChild({
      states: [
        cmTypeUiConfigState
      ]
    }),
    CmTypeUiConfigCmIdentificationModule,
    CmTypeUiConfigCmProcessingModule,
    CmTypeUiConfigCmClosureModule
  ],
  declarations: [ CmTypeUiConfig ],
  entryComponents: []
})
class CmTypeUiConfigModule { }

export { CmTypeUiConfigModule };
