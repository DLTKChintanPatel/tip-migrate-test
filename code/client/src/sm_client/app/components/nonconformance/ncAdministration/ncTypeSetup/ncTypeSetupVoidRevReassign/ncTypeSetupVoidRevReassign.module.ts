import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupVoidRevReassign }  from './ncTypeSetupVoidRevReassign.component';
import { ncTypeSetupVoidRevReassignState } from './ncTypeSetupVoidRevReassign.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupVoidRevReassignState
      ]
    }),
  ],
  declarations: [ NcTypeSetupVoidRevReassign ],
  entryComponents: []
})
class NcTypeSetupVoidRevReassignModule { }

export { NcTypeSetupVoidRevReassignModule };
