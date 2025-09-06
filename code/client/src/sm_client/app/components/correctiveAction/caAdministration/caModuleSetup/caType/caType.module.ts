import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CaType } from "./caType.component";
import { CatypelistModule } from "./caTypeList/caTypeList.module";
import { ActivationModule } from "./activation/activation.module";
import { IntegrationModule } from "./integration/integration.module";
import { CodeusageModule } from "./codeUsage/codeUsage.module";
import { CaTypeCaPopUpModule } from "./caPopUp/caPopUp.module";
import { CaTypeNotificationsModule } from "./caNotifications/caNotifications.module";
import { ValidationModule } from "./validation/validation.module";
import { VoidrevisionreassignmentModule } from "./voidRevisionReassignment/voidRevisionReassignment.module";
import { CatypecommentsModule } from "./caTypeComments/caTypeComments.module";
import { CatyperelationsModule } from "./caTypeRelations/caTypeRelations.module";
// TODO: // CaTypeUiConfigModule // TODO: Module not found not found in component - commenting out
// import { // CaTypeUiConfigModule // TODO: Module not found } from './caType.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CatypelistModule,
        ActivationModule,
        IntegrationModule,
        CodeusageModule,
        CaTypeCaPopUpModule,
        CaTypeNotificationsModule,
        ValidationModule,
        VoidrevisionreassignmentModule,
        CatyperelationsModule,
        CatypecommentsModule,
        CaType],
})
export class CaTypeModule { }
