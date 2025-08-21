import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { AmTypeUiConfigComponent } from './amTypeUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { AmTypeUiConfigAmIdentificationModule } from "./amTypeUiConfigAmIdentification/amTypeUiConfigAmIdentification.module";
import { AmTypeUiConfigAmResultModule } from './amTypeUiConfigAmResult/amTypeUiConfigAmResult.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        AmTypeUiConfigAmIdentificationModule,
        AmTypeUiConfigAmResultModule,
        AmTypeUiConfigComponent
    ],
})
class AmTypeUiConfigModule { }

export { AmTypeUiConfigModule };
