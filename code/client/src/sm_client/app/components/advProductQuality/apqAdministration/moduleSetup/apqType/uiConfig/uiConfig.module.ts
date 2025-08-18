import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { apqTypeUiConfigState } from ...;
import { ApqTypeUiConfig } from './uiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { ApqTypeUiConfigApqIdentificationModule } from './uiConfigApqIdentification/uiConfigApqIdentification.module';
import { ApqTypeUiConfigApqProcessingModule } from './uiConfigApqProcessing/uiConfigApqProcessing.module';
import { ApqTypeUiConfigApqClosureModule } from './uiConfigApqClosure/uiConfigApqClosure.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    ApqTypeUiConfigApqIdentificationModule,
    ApqTypeUiConfigApqProcessingModule,
    ApqTypeUiConfigApqClosureModule
  ],
  declarations: [ ApqTypeUiConfig ],
  
})
class ApqTypeUiConfigModule { }

export { ApqTypeUiConfigModule };
