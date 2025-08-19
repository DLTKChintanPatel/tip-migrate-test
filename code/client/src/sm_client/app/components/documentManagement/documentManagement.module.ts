import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DocumentManagementRoutingModule } from './documentManagement-routing.module';
import { DxHtmlEditorModule } from "devextreme-angular";
import { DocumentManagement } from "./documentManagement.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { documentManagementState } from ...;
import { SessionVariablesModule } from "./sessionVariables/sessionVariables.module";
import { DmProcessModule } from "./dmProcess/dmProcess.module";


@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    CommonModule,
    DxHtmlEditorModule,
    SessionVariablesModule,
    DmProcessModule,
        // MIGRATION: Angular Router will be configured separately
        DocumentManagementRoutingModule
    ],
  declarations: [ DocumentManagement ],
  
})
class DocumentManagementModule { }

export { DocumentManagementModule };