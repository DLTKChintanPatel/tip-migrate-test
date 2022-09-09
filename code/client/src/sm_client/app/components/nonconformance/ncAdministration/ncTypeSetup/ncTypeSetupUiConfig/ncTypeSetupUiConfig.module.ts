import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { ncTypeSetupUiConfigState } from './ncTypeSetupUiConfig.state';
import { NcTypeSetupUiConfig } from './ncTypeSetupUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { NcTypeSetupUiConfigIdentificationModule } from './ncTypeSetupUiConfigIdentification/ncTypeSetupUiConfigIdentification.module';
import { NcTypeSetupUiConfigDiscrepancyModule } from './ncTypeSetupUiConfigDiscrepancy/ncTypeSetupUiConfigDiscrepancy.module';
import { NcTypeSetupUiConfigCauseCorrectiveActionModule } from './ncTypeSetupUiConfigCauseCorrectiveAction/ncTypeSetupUiConfigCauseCorrectiveAction.module';
import { NcTypeSetupUiConfigDispositionModule } from './ncTypeSetupUiConfigDisposition/ncTypeSetupUiConfigDisposition.module';
import { NcTypeSetupUiConfigClosureModule } from './ncTypeSetupUiConfigClosure/ncTypeSetupUiConfigClosure.module';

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
    NcTypeSetupUiConfigCauseCorrectiveActionModule,
    NcTypeSetupUiConfigDispositionModule,
    NcTypeSetupUiConfigClosureModule
  ],
  declarations: [ NcTypeSetupUiConfig ],
  entryComponents: []
})
class NcTypeSetupUiConfigModule { }

export { NcTypeSetupUiConfigModule };
