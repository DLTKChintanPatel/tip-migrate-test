import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { apqTypeUiConfigState } from './uiConfig.state';
import { ApqTypeUiConfig } from './uiConfig.component';
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { ApqTypeUiConfigApqIdentificationModule } from './uiConfigApqIdentification/uiConfigApqIdentification.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DataSegmentFindFormModule,
    UIRouterModule.forChild({
      states: [
        apqTypeUiConfigState
      ]
    }),
    ApqTypeUiConfigApqIdentificationModule,
  ],
  declarations: [ ApqTypeUiConfig ],
  entryComponents: []
})
class ApqTypeUiConfigModule { }

export { ApqTypeUiConfigModule };
