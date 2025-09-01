import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { DxCheckBoxModule, DxHtmlEditorModule, DxRadioGroupModule, DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { CaTaskPlanTemplateFormView } from "./caTaskPlanTemplateFormView.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { GenericCodeMaintenanceFormViewModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
// TODO: Fix missing module - CaCodeFindFormModule not exported from component
// import { CaCodeFindFormModule } from './caTaskPlanTemplateFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        GridModule,
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        DxTextBoxModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        // CaCodeFindFormModule, // TODO: Fix missing module
        ReassigneeFindFormModule,
        DxCheckBoxModule,
        DxRadioGroupModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // Modal component - no routing needed,
        CaTaskPlanTemplateFormView
    ],
})
class CaTaskPlanTemplateFormViewModule { }

export { CaTaskPlanTemplateFormViewModule };
