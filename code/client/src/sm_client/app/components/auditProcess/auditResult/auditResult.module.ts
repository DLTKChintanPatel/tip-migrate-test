import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { AuditResultComponent } from "./auditResult.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { StandardTextFindFormModule } from "../../common/findFormAngular/standardTextFindForm/standardTextFindForm.module";
import { CommonCriteriaFindFormModule } from "../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipQaUiLabelModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { DxNumberBoxModule } from "devextreme-angular";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        TipZoomMemoFormModule,DataSegmentFindFormModule,
        StandardTextFindFormModule,
        CommonCriteriaFindFormModule,
        TipAttributeDirectivesModule,
        ReassigneeFindFormModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
        TipQaUiLabelModule,
        TipQaUiModule,
        DxNumberBoxModule],
    declarations: [AuditResultComponent],})
class AuditResultModule {};
export { AuditResultModule };