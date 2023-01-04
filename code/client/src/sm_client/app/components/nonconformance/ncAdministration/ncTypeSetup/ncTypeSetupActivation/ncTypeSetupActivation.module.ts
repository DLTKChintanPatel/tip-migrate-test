import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupActivation }  from './ncTypeSetupActivation.component';
import { ncTypeSetupActivationState } from './ncTypeSetupActivation.state';
import { NcTypeSetupActivationGeneralModule } from "./ncTypeSetupActivationGeneral/ncTypeSetupActivationGeneral.module";
import { NcTypeSetupActivationAutoAssignModule } from "./ncTypeSetupActivationAutoAssign/ncTypeSetupActivationAutoAssign.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupActivationState
      ]
    }),
    NcTypeSetupActivationGeneralModule,
    NcTypeSetupActivationAutoAssignModule,
  ],
  declarations: [ NcTypeSetupActivation ],
  entryComponents: []
})
class NcTypeSetupActivationModule { }

export { NcTypeSetupActivationModule };
