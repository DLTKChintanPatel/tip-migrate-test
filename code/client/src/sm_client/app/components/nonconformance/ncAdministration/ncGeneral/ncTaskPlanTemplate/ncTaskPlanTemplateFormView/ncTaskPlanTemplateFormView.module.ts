import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { DxCheckBoxModule, DxHtmlEditorModule, DxRadioGroupModule, DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { NcTaskPlanTemplateFormView } from "./ncTaskPlanTemplateFormView.component";
import { ncTaskPlanTemplateFormViewState } from "./ncTaskPlanTemplateFormView.state";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceFormViewModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { ReassigneeFindFormModule } from "../../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipAttachmentBarModule } from "../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { NcTaskCodeFindFormModule } from "../../../../../common/findFormAngular/ncTaskCodeFindForm/ncTaskCodeFindForm.module";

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
    NcTaskCodeFindFormModule,
    ReassigneeFindFormModule,
    DxCheckBoxModule,
    DxRadioGroupModule,
    UIRouterModule.forChild({
      states: [
        ncTaskPlanTemplateFormViewState
      ]
    }),
  ],
  declarations: [NcTaskPlanTemplateFormView]
})
class NcTaskPlanTemplateFormViewModule { }

export { NcTaskPlanTemplateFormViewModule };
