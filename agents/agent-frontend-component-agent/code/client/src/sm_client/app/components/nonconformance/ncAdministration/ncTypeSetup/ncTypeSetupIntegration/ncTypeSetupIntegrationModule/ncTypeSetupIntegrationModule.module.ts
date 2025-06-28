import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupIntegrationModule }  from './ncTypeSetupIntegrationModule.component';
import { ncTypeSetupIntegrationModuleState } from './ncTypeSetupIntegrationModule.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupIntegrationModuleState
      ]
    }),
  ],
  declarations: [ NcTypeSetupIntegrationModule ],
  
})
class NcTypeSetupIntegrationModuleModule { }

export { NcTypeSetupIntegrationModuleModule };
