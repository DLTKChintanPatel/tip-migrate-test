import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ApqType }  from './apqType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ApqTypeListModule,
        ApqTypeActivationModule,
        ApqTypeVoidRevisionReassignmentModule,
        ApqTypeNotificationsModule,
        ApqTypeCommentsModule,
        ApqTypeRelationsModule,
        ApqTypeUiConfigModule,
        ApqType
    ],
})
class ApqTypeModule { }

export { ApqTypeModule };
