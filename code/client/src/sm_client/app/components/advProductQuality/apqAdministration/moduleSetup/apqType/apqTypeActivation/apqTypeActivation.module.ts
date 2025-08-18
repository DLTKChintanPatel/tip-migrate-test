import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

// MIGRATION: State files will be converted to Angular Router routes
// import { apqTypeActivationState } from ...;
import { ApqTypeActivation } from './apqTypeActivation.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ApqTypeActivation]
})
class ApqTypeActivationModule { }

export { ApqTypeActivationModule };
