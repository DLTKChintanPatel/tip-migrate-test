import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { CaTypeUiConfig } from "./caTypeUiConfig.component";
import { caTypeUiConfigState } from "./caTypeUiConfig.state";
import { caTypeUiConfigCaIdentificationModule } from "./uiConfigCaIdentification/uiConfigCaIdentification.module";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
    caTypeUiConfigCaIdentificationModule,
    UIRouterModule.forChild({
      states: [
        caTypeUiConfigState
      ]
    })
  ],
  declarations: [ CaTypeUiConfig ],
  entryComponents: []
})
class CaTypeUiConfigModule { }

export { CaTypeUiConfigModule };
