import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { dmTypeUiConfigState } from './dmTypeUiConfig.state';
import { DmTypeUiConfig } from './dmTypeUiConfig.component';
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { DmTypeUiConfigDmParentDocumentModule } from './dmTypeUiConfigDmParentDocument/dmTypeUiConfigDmParentDocument.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
    UIRouterModule.forChild({
      states: [
        dmTypeUiConfigState
      ]
    }),
    DmTypeUiConfigDmParentDocumentModule
  ],
  declarations: [ DmTypeUiConfig ],
  entryComponents: []
})
class DmTypeUiConfigModule { }

export { DmTypeUiConfigModule };
