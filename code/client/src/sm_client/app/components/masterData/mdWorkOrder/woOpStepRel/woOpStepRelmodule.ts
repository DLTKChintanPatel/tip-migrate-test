import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { DepartmentFindFormModule } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { ProcessFindFormModule } from "../../../common/findFormAngular/processFindForm/processFindForm.module";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { WorkCenterFindFormModule } from "../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { WOOpStepRelComponent } from "./woOpStepRel.component";
import { woOpStepRelState } from "./woOpStepRel.state";
import { TipAuditTrailModule } from "../../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DepartmentFindFormModule,
        WorkCenterFindFormModule,
        ProcessFindFormModule,
        AssetNumberFindFormModule,
        SkillLevelFindFormModule,
        OperationFindFormModule,
        TipAttachmentBarModule,
        GridModule,
        DxTextBoxModule,
        TipAttributeDirectivesModule,
        TipAuditTrailModule,
        UIRouterModule.forChild({
            states: [
                woOpStepRelState
              ]
        })

    ],
    declarations: [
        WOOpStepRelComponent
    ],
})
class WOOpStepRelModule {};

export { WOOpStepRelModule };