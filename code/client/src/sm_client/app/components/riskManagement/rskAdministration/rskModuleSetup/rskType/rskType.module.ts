import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RskTypeComponent } from "./rskType.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { rskTypeState } from ...;
import { RskTypeListModule } from "./rskTypeList/rskTypeList.module";
import { RskTypeActivationModule } from "./rskTypeActivation/rskTypeActivation.module";
import { RskTypeIntegrationModule } from "./rskTypeIntegration/rskTypeIntegration.module";
import { RskTypeVoidRevisionReassignmentModule } from "./rskTypeVoidRevisionReassignment/rskTypeVoidRevisionReassignment.module";
import { RskTypeRelationsModule } from "./rskTypeRelations/rskTypeRelations.module";
import { RskTypeNotificationsModule } from "./rskTypeNotifications/rskTypeNotifications.module";
import { RskTypeCommentsModule } from "./rskTypeComments/rskTypeComments.module";
import { RskTypeUiConfigModule } from "./uiConfig/uiConfig.module";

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
    RskTypeUiConfigModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ RskTypeComponent ],
  
})
class RskTypeModule { }

export { RskTypeModule };
