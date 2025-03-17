import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { DxCheckBoxModule, DxHtmlEditorModule, DxRadioGroupModule, DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DmTaskPlanTemplateFormView } from "./dmTaskPlanTemplateFormView.component";
import { dmTaskPlanTemplateFormViewState } from "./dmTaskPlanTemplateFormView.state";
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DmTaskCodeFindFormModule } from "../../../common/findFormAngular/dmTaskCodeFindForm/dmTaskCodeFindForm.module";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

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
    UIRouterModule.forChild({
      states: [
        dmTaskPlanTemplateFormViewState
      ]
    }),
  ],
  declarations: [DmTaskPlanTemplateFormView]
})
class DmTaskPlanTemplateFormViewModule { }

export { DmTaskPlanTemplateFormViewModule };
