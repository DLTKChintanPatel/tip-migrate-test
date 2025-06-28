import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupCodeUsageGeneral }  from './ncTypeSetupCodeUsageGeneral.component';
import { ncTypeSetupCodeUsageGeneralState } from './ncTypeSetupCodeUsageGeneral.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { StandardDispositionFindFormModule } from "src/sm_client/app/components/common/findFormAngular/standardDispositionFindForm/standardDispositionFindForm.module";
import { DispositionCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupCodeUsageGeneralState
      ]
    }),
    StandardDispositionFindFormModule,
    DispositionCodeFindFormModule
  ],
  declarations: [ NcTypeSetupCodeUsageGeneral ],
  
})
class NcTypeSetupCodeUsageGeneralModule { }

export { NcTypeSetupCodeUsageGeneralModule };
