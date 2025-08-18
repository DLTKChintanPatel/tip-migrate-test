import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { NcTypeSetupActivation }  from './ncTypeSetupActivation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupActivationState } from ...;
import { NcTypeSetupActivationGeneralModule } from "./ncTypeSetupActivationGeneral/ncTypeSetupActivationGeneral.module";
import { NcTypeSetupActivationAutoAssignModule } from "./ncTypeSetupActivationAutoAssign/ncTypeSetupActivationAutoAssign.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        NcTypeSetupActivationGeneralModule,
    NcTypeSetupActivationAutoAssignModule,
  ],
  declarations: [ NcTypeSetupActivation ],
  
})
class NcTypeSetupActivationModule { }

export { NcTypeSetupActivationModule };
