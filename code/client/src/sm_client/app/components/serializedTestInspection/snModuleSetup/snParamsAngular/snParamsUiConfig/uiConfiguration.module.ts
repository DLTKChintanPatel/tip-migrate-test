import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { UiConfiguration } from "./uiConfiguration.component";
import { UiConfigurationState } from "./uiConfiguration.state";
import { UiConfigTcDetailModule } from "./uiConfigTcDetail/uiConfigTcDetail.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
    UIRouterModule.forChild({
      states: [
        UiConfigurationState
      ]
    }),
    UiConfigTcDetailModule, 
  ],
  declarations: [ UiConfiguration ],
  entryComponents: []
})
class UiConfigurationModule { }

export { UiConfigurationModule };
