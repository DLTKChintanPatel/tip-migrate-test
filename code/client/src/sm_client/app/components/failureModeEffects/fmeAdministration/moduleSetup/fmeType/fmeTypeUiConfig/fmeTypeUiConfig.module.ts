import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { fmeTypeUiConfigState } from './fmeTypeUiConfig.state';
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
    UIRouterModule.forChild({
      states: [
        fmeTypeUiConfigState
      ]
    }),
    FmeTypeUiConfigFmeIdentificationModule,
    FmeTypeUiConfigFmeClosureModule,
    FmeTypeUiConfigFmeProcessingModule
  ],
  declarations: [FmeTypeUiConfigComponent],
  entryComponents: []
})
class FmeTypeUiConfigModule { }

export { FmeTypeUiConfigModule };
