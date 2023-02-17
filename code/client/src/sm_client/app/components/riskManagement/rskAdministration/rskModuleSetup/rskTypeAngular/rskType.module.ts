import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { RskTypeComponent } from "./rskType.component";
import { rskTypeState } from "./rskType.state";
import { RskTypeListModule } from "./rskTypeList/rskTypeList.module";
import { RskTypeActivationModule } from "./rskTypeActivation/rskTypeActivation.module";
import { RskTypeIntegrationModule } from "./rskTypeIntegration/rskTypeIntegration.module";
import { RskTypeVoidRevisionReassignmentModule } from "./rskTypeVoidRevisionReassignment/rskTypeVoidRevisionReassignment.module";
import { RskTypeRelationsModule } from "./rskTypeRelations/rskTypeRelations.module";
import { RskTypeNotificationsModule } from "./rskTypeNotifications/rskTypeNotifications.module";
import { RskTypeCommentsModule } from "./rskTypeComments/rskTypeComments.module";
// import { RskTypeUiConfigModule } from "./uiConfig/uiConfig.module";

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
    // RskTypeUiConfigModule,
    UIRouterModule.forChild({
      states: [ rskTypeState ],
    }),
  ],
  declarations: [ RskTypeComponent ],
  entryComponents: []
})
class RskTypeModule { }

export { RskTypeModule };
