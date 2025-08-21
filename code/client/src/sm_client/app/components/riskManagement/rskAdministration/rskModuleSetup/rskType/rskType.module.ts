import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RskTypeComponent } from "./rskType.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RskTypeListModule } from "./rskTypeList/rskTypeList.module";
import { RskTypeActivationModule } from "./rskTypeActivation/rskTypeActivation.module";
import { RskTypeIntegrationModule } from "./rskTypeIntegration/rskTypeIntegration.module";
import { RskTypeVoidRevisionReassignmentModule } from "./rskTypeVoidRevisionReassignment/rskTypeVoidRevisionReassignment.module";
import { RskTypeRelationsModule } from "./rskTypeRelations/rskTypeRelations.module";
import { RskTypeNotificationsModule } from "./rskTypeNotifications/rskTypeNotifications.module";
import { RskTypeCommentsModule } from "./rskTypeComments/rskTypeComments.module";
// import { UiConfigModule } from './uiConfig/uiConfig.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        RskTypeListModule,
        RskTypeActivationModule,
        RskTypeIntegrationModule,
        RskTypeVoidRevisionReassignmentModule,
        RskTypeRelationsModule,
        RskTypeNotificationsModule,
        RskTypeCommentsModule,
        // UiConfigModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RskTypeComponent
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class RskTypeModule { }

export { RskTypeModule };
