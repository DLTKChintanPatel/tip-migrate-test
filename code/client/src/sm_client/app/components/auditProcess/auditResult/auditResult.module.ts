import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { auditResultState } from "./auditResult.state";
import { AuditResultComponent } from "./auditResult.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { MemoTextFindFormModule } from "../../common/findFormAngular/memoTextFindForm/memoTextFindForm.module";
import { StandardTextFindFormModule } from "../../common/findFormAngular/standardTextFindForm/standardTextFindForm.module";
import { CommonCriteriaFindFormModule } from "../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        UIRouterModule.forChild({
            states: [auditResultState]
        }),
        TipZoomMemoFormModule,
        DataSegmentFindFormModule,
        MemoTextFindFormModule,
        StandardTextFindFormModule,
        CommonCriteriaFindFormModule,
        TipAttributeDirectivesModule,
        ReassigneeFindFormModule,
    ],
    declarations: [AuditResultComponent]
})
class AuditResultModule {};
export { AuditResultModule };