import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { SerialNumAssignmentsFormView }  from './serialNumAssignmentsFormView.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { SerialNumAssignmentsFormViewState } from ...;
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { TipUidFormModule } from "src/sm_client/app/components/common/uidForm/tipUidForm.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { BrowserModule } from "@angular/platform-browser";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [TipTrimSpaceModule, CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    FormsModule,
    TipAttributeDirectivesModule,
    TipDateFieldModule,
    LocationFindFormModule,
    CustomerFindFormModule,
    ContractFindFormModule,
    ProjectFindFormModule,
    TipUidFormModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    GridModule,
    BrowserModule
  ],
  declarations: [ SerialNumAssignmentsFormView ],
  
})
class SerialNumAssignmentsFormViewModule { }

export { SerialNumAssignmentsFormViewModule };
