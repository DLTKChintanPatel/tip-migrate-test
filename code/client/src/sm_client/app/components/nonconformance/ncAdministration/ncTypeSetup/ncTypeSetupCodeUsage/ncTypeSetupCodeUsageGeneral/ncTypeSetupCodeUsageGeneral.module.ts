import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { NcTypeSetupCodeUsageGeneral }  from './ncTypeSetupCodeUsageGeneral.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupCodeUsageGeneralState } from ...;
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { StandardDispositionFindFormModule } from "src/sm_client/app/components/common/findFormAngular/standardDispositionFindForm/standardDispositionFindForm.module";
import { DispositionCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        StandardDispositionFindFormModule,
    DispositionCodeFindFormModule
  ],
  declarations: [ NcTypeSetupCodeUsageGeneral ],
  
})
class NcTypeSetupCodeUsageGeneralModule { }

export { NcTypeSetupCodeUsageGeneralModule };
