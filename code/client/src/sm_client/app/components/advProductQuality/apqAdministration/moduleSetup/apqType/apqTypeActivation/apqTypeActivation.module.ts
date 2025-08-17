import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { apqTypeActivationState } from './apqTypeActivation.state';
import { ApqTypeActivation } from './apqTypeActivation.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        apqTypeActivationState
      ]
    }),
  ],
  declarations: [ApqTypeActivation]
})
class ApqTypeActivationModule { }

export { ApqTypeActivationModule };
