import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from '@uirouter/angular';
import { fmeTypeState } from './fmeType.state';
import { FmeTypeListModule } from "./fmeTypeList/fmeTypeList.module";
import { FmeTypeComponent } from './fmeType.component';
import { FmeTypeActivationModule } from "./fmeTypeActivation/fmeTypeActivation.module";
import { FmeTypeCommentsModule } from "./fmeTypeComments/fmeTypeComments.module";
import { FmeTypeIntegrationModule } from "./fmeTypeIntegration/fmeTypeIntegration.module";
import { FmeTypeValidationModule } from "./fmeTypeValidation/fmeTypeValidation.module";
import { FmeTypeVoidRevisionReassignmentModule } from "./fmeTypeVoidRevisionReassignment/fmeTypeVoidRevisionReassignment.module";
import { FmeTypeNotificationsModule } from "./fmeTypeNotifications/fmeTypeNotifications.module";

@NgModule({
    imports: [ 
        CommonModule,
        UIRouterModule.forChild({
            states: [
                fmeTypeState
            ]
        }),
        FmeTypeListModule,
        FmeTypeActivationModule,
        FmeTypeCommentsModule,
        FmeTypeIntegrationModule,
        FmeTypeValidationModule,
        FmeTypeVoidRevisionReassignmentModule,
        FmeTypeNotificationsModule
    ],
    declarations: [FmeTypeComponent]
})
class FmeTypeModule { }
export { FmeTypeModule };