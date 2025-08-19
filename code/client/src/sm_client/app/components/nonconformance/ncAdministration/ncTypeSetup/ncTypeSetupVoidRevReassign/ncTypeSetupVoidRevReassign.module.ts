import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { NcTypeSetupVoidRevReassign }  from './ncTypeSetupVoidRevReassign.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupVoidRevReassignState } from ...;
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ NcTypeSetupVoidRevReassign ],
  
})
class NcTypeSetupVoidRevReassignModule { }

export { NcTypeSetupVoidRevReassignModule };
