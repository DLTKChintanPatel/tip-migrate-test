import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupIntegration }  from './ncTypeSetupIntegration.component';
import { ncTypeSetupIntegrationState } from './ncTypeSetupIntegration.state';
import { NcTypeSetupIntegrationModule as NcTypeSetupIntegrationSubModule } from "./ncTypeSetupIntegrationModule/ncTypeSetupIntegrationModule.module";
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
    NcTypeSetupIntegrationSubModule,
    NcTypeSetupIntegrationTypeModule,
  ],
  declarations: [ NcTypeSetupIntegration ],
  
})
class NcTypeSetupIntegrationModule { }

export { NcTypeSetupIntegrationModule };
