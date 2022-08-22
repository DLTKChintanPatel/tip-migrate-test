import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupIntegrationType }  from './ncTypeSetupIntegrationType.component';
import { ncTypeSetupIntegrationTypeState } from '././ncTypeSetupIntegrationType.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupIntegrationTypeState
      ]
    }),
  ],
  declarations: [ NcTypeSetupIntegrationType ],
  entryComponents: []
})
class NcTypeSetupIntegrationTypeModule { }

export { NcTypeSetupIntegrationTypeModule };
