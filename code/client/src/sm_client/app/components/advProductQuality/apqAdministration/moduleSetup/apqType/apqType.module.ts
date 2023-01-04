import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { ApqType }  from './apqType.component';
import { apqTypeState } from './apqType.state';
import { ApqTypeListModule } from './apqTypeList/apqTypeList.module';
import { ApqTypeActivationModule } from './apqTypeActivation/apqTypeActivation.module';
import { ApqTypeVoidRevisionReassignmentModule } from './apqTypeVoidRevisionReassignment/apqTypeVoidRevisionReassignment.module';
import { ApqTypeNotificationsModule } from './apqTypeNotifications/apqTypeNotifications.module';
import { ApqTypeCommentsModule } from './apqTypeComments/apqTypeComments.module';
import { ApqTypeRelationsModule } from './apqTypeRelations/apqTypeRelations.module';
import { ApqTypeUiConfigModule } from './uiConfig/uiConfig.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        apqTypeState
      ]
    }),
    ApqTypeListModule,
    ApqTypeActivationModule,
    ApqTypeVoidRevisionReassignmentModule,
    ApqTypeNotificationsModule,
    ApqTypeCommentsModule,
    ApqTypeRelationsModule,
    ApqTypeUiConfigModule,
  ],
  declarations: [ ApqType ],
  entryComponents: []
})
class ApqTypeModule { }

export { ApqTypeModule };
