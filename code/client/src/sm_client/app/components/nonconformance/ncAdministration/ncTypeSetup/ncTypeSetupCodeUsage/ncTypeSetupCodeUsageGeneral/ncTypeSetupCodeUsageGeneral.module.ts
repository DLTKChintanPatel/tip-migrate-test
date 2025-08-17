import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupCodeUsageGeneral }  from './ncTypeSetupCodeUsageGeneral.component';
import { ncTypeSetupCodeUsageGeneralState } from './ncTypeSetupCodeUsageGeneral.state';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { StandardDispositionFindFormModule } from '../../../../../common/findFormAngular/standardDispositionFindForm/standardDispositionFindForm.module';
import { DispositionCodeFindFormModule } from '../../../../../common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module';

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
