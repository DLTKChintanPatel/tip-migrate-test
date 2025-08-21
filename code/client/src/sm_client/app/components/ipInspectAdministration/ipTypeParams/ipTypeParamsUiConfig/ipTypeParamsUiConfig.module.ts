import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { IpTypeParamsUiConfig } from './ipTypeParamsUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { IpTypeParamsUiConfigCreateModule } from './ipTypeParamsUiConfigCreate/ipTypeParamsUiConfigCreate.module';
import { IpTypeParamsUiConfigIdentModule } from './ipTypeParamsUiConfigIdent/ipTypeParamsUiConfigIdent.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        IpTypeParamsUiConfigCreateModule,
        IpTypeParamsUiConfigIdentModule,
        IpTypeParamsUiConfig
    ],
})
class IpTypeParamsUiConfigModule { }

export { IpTypeParamsUiConfigModule };
