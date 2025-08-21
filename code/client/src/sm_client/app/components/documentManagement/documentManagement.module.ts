import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// BrowserModule removed - should only be used in app.module.ts
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DocumentManagementRoutingModule } from './documentManagement-routing.module';
import { DxHtmlEditorModule } from "devextreme-angular";
import { DocumentManagement } from "./documentManagement.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SessionVariablesModule } from "./sessionVariables/sessionVariables.module";
import { DmProcessModule } from './dmProcess/dmProcess.module';

@NgModule({
    imports: [
        // BrowserModule removed - CommonModule is sufficient for feature modules
        FormsModule,
        CommonModule,
        DxHtmlEditorModule,
        SessionVariablesModule,
        DmProcessModule,
        // MIGRATION: Angular Router will be configured separately
        DocumentManagementRoutingModule,
        DocumentManagement
    ],
})
export class DocumentManagementModule { }