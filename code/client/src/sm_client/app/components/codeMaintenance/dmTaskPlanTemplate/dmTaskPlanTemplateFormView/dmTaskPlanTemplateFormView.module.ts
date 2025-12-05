import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { DxCheckBoxModule, DxHtmlEditorModule, DxRadioGroupModule, DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DmTaskPlanTemplateFormView } from "./dmTaskPlanTemplateFormView.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { FormsModule } from "@angular/forms";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DmTaskCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dmTaskCodeFindForm/dmTaskCodeFindForm.module";
import { ReassigneeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';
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
        DmTaskCodeFindFormModule,
        ReassigneeFindFormModule,
        DxCheckBoxModule,
        DxRadioGroupModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
        // MIGRATION: DmTaskPlanTemplateFormView is now standalone and removed from module imports
    ],
})
export class DmTaskPlanTemplateFormViewModule {}
