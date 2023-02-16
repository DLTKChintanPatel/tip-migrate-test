import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { ipTypeParamsUiConfigState } from './ipTypeParamsUiConfig.state';
import { IpTypeParamsUiConfig } from './ipTypeParamsUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { IpTypeParamsUiConfigCreateModule } from './ipTypeParamsUiConfigCreate/ipTypeParamsUiConfigCreate.module';
import { IpTypeParamsUiConfigIdentModule } from './IpTypeParamsUiConfigIdent/IpTypeParamsUiConfigIdent.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsUiConfigState
      ]
    }),
    IpTypeParamsUiConfigCreateModule,
    IpTypeParamsUiConfigIdentModule
  ],
  declarations: [ IpTypeParamsUiConfig ],
  entryComponents: []
})
class IpTypeParamsUiConfigModule { }

export { IpTypeParamsUiConfigModule };
