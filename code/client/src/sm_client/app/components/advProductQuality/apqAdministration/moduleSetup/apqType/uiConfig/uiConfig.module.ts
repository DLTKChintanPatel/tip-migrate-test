import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { apqTypeUiConfigState } from './uiConfig.state';
import { ApqTypeUiConfig } from './uiConfig.component';
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { ApqTypeUiConfigApqIdentificationModule } from './uiConfigApqIdentification/uiConfigApqIdentification.module';
import { ApqTypeUiConfigApqProcessingModule } from './uiConfigApqProcessing/uiConfigApqProcessing.module';
import { ApqTypeUiConfigApqClosureModule } from './uiConfigApqClosure/uiConfigApqClosure.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DataSegmentFindFormModule,
    LanguageOptionsModule,
    UIRouterModule.forChild({
      states: [
        apqTypeUiConfigState
      ]
    }),
    ApqTypeUiConfigApqIdentificationModule,
    ApqTypeUiConfigApqProcessingModule,
    ApqTypeUiConfigApqClosureModule
  ],
  declarations: [ ApqTypeUiConfig ],
  entryComponents: []
})
class ApqTypeUiConfigModule { }

export { ApqTypeUiConfigModule };
