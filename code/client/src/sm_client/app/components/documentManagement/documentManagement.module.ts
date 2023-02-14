import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { DocumentManagement } from "./documentManagement.component";
import { documentManagementState } from "./documentManagement.state";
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
    UIRouterModule.forChild({
        states: [
          documentManagementState
        ]
      }),
  ],
  declarations: [ DocumentManagement ],
  entryComponents: []
})
class DocumentManagementModule { }

export { DocumentManagementModule };