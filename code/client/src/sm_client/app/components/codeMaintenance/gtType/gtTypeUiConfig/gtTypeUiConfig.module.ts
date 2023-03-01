import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { gtTypeUiConfigState } from './gtTypeUiConfig.state';
import { GtTypeUiConfig } from './gtTypeUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
    UIRouterModule.forChild({
      states: [
        gtTypeUiConfigState
      ]
    }),
    // GtTypeUiConfigDmParentDocumentModule
  ],
  declarations: [ GtTypeUiConfig ],
  entryComponents: []
})
class GtTypeUiConfigModule { }

export { GtTypeUiConfigModule };
