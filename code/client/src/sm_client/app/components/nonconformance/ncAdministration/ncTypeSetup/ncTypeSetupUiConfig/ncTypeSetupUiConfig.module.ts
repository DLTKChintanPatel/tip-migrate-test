import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { ncTypeSetupUiConfigState } from './ncTypeSetupUiConfig.state';
import { NcTypeSetupUiConfig } from './ncTypeSetupUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { NcTypeSetupUiConfigIdentificationModule } from './ncTypeSetupUiConfigIdentification/ncTypeSetupUiConfigIdentification.module';
import { NcTypeSetupUiConfigDiscrepancyModule } from './ncTypeSetupUiConfigDiscrepancy/ncTypeSetupUiConfigDiscrepancy.module';
// import { NcTypeSetupUiConfigClosureModule } from './uiConfigClosure/uiConfigClosure.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupUiConfigState
      ]
    }),
    NcTypeSetupUiConfigIdentificationModule,
    NcTypeSetupUiConfigDiscrepancyModule,
    // NcTypeSetupUiConfigClosureModule
  ],
  declarations: [ NcTypeSetupUiConfig ],
  entryComponents: []
})
class NcTypeSetupUiConfigModule { }

export { NcTypeSetupUiConfigModule };
