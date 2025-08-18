import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeTypeUiConfigState } from ...;
import { FmeTypeUiConfigComponent } from './fmeTypeUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { FmeTypeUiConfigFmeIdentificationModule } from "./fmeTypeUiConfigFmeIdentification/fmeTypeUiConfigFmeIdentification.module";
import { FmeTypeUiConfigFmeClosureModule } from "./fmeTypeUiConfigFmeClosure/fmeTypeUiConfigFmeClosure.module";
import { FmeTypeUiConfigFmeProcessingModule } from "./fmeTypeUiConfigFmeProcessing/fmeTypeUiConfigFmeProcessing.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    FmeTypeUiConfigFmeIdentificationModule,
    FmeTypeUiConfigFmeClosureModule,
    FmeTypeUiConfigFmeProcessingModule
  ],
  declarations: [FmeTypeUiConfigComponent],
  
})
class FmeTypeUiConfigModule { }

export { FmeTypeUiConfigModule };
