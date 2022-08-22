import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupIntegration }  from './ncTypeSetupIntegration.component';
import { ncTypeSetupIntegrationState } from './ncTypeSetupIntegration.state';
import { NcTypeSetupIntegrationModuleModule } from "./ncTypeSetupIntegrationModule/ncTypeSetupIntegrationModule.module";
import { NcTypeSetupIntegrationTypeModule } from "./ncTypeSetupIntegrationType/ncTypeSetupIntegrationType.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupIntegrationState
      ]
    }),
    NcTypeSetupIntegrationModuleModule,
    NcTypeSetupIntegrationTypeModule,
  ],
  declarations: [ NcTypeSetupIntegration ],
  entryComponents: []
})
class NcTypeSetupIntegrationModule { }

export { NcTypeSetupIntegrationModule };
