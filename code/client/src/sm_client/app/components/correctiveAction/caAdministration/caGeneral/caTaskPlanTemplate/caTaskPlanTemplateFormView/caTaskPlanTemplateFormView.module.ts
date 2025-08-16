import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { DxCheckBoxModule, DxHtmlEditorModule, DxRadioGroupModule, DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { CaTaskPlanTemplateFormView } from "./caTaskPlanTemplateFormView.component";
import { caTaskPlanTemplateFormViewState } from "./caTaskPlanTemplateFormView.state";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceFormViewModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { ReassigneeFindFormModule } from "../../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipAttachmentBarModule } from "../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CaCodeFindFormModule } from "../../../../../common/findFormAngular/caCodeFindForm/caCodeFindForm.module";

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
    CaCodeFindFormModule,
    ReassigneeFindFormModule,
    DxCheckBoxModule,
    DxRadioGroupModule,
    UIRouterModule.forChild({
      states: [
        caTaskPlanTemplateFormViewState
      ]
    }),
  ],
  declarations: [CaTaskPlanTemplateFormView]
})
class CaTaskPlanTemplateFormViewModule { }

export { CaTaskPlanTemplateFormViewModule };
