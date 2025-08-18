import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router disabled during Angular Router migration
// import { } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeTypeState } from ...;
import { FmeTypeListModule } from "./fmeTypeList/fmeTypeList.module";
import { FmeTypeComponent } from './fmeType.component';
import { FmeTypeActivationModule } from "./fmeTypeActivation/fmeTypeActivation.module";
import { FmeTypeCommentsModule } from "./fmeTypeComments/fmeTypeComments.module";
import { FmeTypeIntegrationModule } from "./fmeTypeIntegration/fmeTypeIntegration.module";
import { FmeTypeValidationModule } from "./fmeTypeValidation/fmeTypeValidation.module";
import { FmeTypeVoidRevisionReassignmentModule } from "./fmeTypeVoidRevisionReassignment/fmeTypeVoidRevisionReassignment.module";
import { FmeTypeNotificationsModule } from "./fmeTypeNotifications/fmeTypeNotifications.module";
import { FmeTypeRelationsModule } from "./fmeTypeRelations/fmeTypeRelations.module";
import { FmeTypeUiConfigModule } from "./fmeTypeUiConfig/fmeTypeUiConfig.module";

@NgModule({
    imports: [ 
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule        FmeTypeListModule,
        FmeTypeActivationModule,
        FmeTypeCommentsModule,
        FmeTypeIntegrationModule,
        FmeTypeValidationModule,
        FmeTypeVoidRevisionReassignmentModule,
        FmeTypeNotificationsModule,
        FmeTypeRelationsModule,
        FmeTypeUiConfigModule
    ],
    declarations: [FmeTypeComponent]
})
class FmeTypeModule { }
export { FmeTypeModule };