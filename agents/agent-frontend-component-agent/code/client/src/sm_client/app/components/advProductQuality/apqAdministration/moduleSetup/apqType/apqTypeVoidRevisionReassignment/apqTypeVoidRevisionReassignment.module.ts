import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { apqTypeVoidRevisionReassignmentState } from './apqTypeVoidRevisionReassignment.state';
import { ApqTypeVoidRevisionReassignment } from './apqTypeVoidRevisionReassignment.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        apqTypeVoidRevisionReassignmentState
      ]
    }),
  ],
  declarations: [ApqTypeVoidRevisionReassignment]
})
class ApqTypeVoidRevisionReassignmentModule { }

export { ApqTypeVoidRevisionReassignmentModule };
