import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        NcTypeSetupUiConfigIdentificationModule,
        NcTypeSetupUiConfigDiscrepancyModule,
        NcTypeSetupUiConfigCauseCorrectiveActionModule,
        NcTypeSetupUiConfigDispositionModule,
        NcTypeSetupUiConfigClosureModule,
        NcTypeSetupUiConfig
    ],
})
class NcTypeSetupUiConfigModule { }

export { NcTypeSetupUiConfigModule };
