import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupIntegrationModule as NcTypeSetupIntegrationComponent }  from './ncTypeSetupIntegrationModule.component';
import { ncTypeSetupIntegrationModuleState } from './ncTypeSetupIntegrationModule.state';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';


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
  declarations: [ NcTypeSetupIntegrationComponent ],
  
})
class NcTypeSetupIntegrationModule { }

export { NcTypeSetupIntegrationModule };
