import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { SerialNumAssignmentsFormView }  from './serialNumAssignmentsFormView.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { TipUidFormModule } from "src/sm_client/app/components/common/uidForm/tipUidForm.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

// MIGRATION: SerialNumAssignmentsFormView component is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        TipTrimSpaceModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        LocationFindFormModule,
        CustomerFindFormModule,
        ContractFindFormModule,
        ProjectFindFormModule,
        TipUidFormModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        GridModule
        // MIGRATION: SerialNumAssignmentsFormView is now standalone and loaded via routes
        // SerialNumAssignmentsFormView removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ]
})
class SerialNumAssignmentsFormViewModule { }

export { SerialNumAssignmentsFormViewModule };
