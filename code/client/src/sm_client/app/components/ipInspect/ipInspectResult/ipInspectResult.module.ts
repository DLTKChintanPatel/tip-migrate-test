import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';;
import {IpInspectResultComponent} from "./ipInspectResult.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {IpInspectResultState} from [state file];
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { MemoTextFindFormModule } from "src/sm_client/app/components/common/findFormAngular/memoTextFindForm/memoTextFindForm.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipSfeClockModule } from "src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipUidFormModule } from "src/sm_client/app/components/common/uidForm/tipUidForm.module";
import { SpcPastResultsStandaloneModule } from "src/sm_client/app/components/statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetailsStandalone.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule, TipInfoDrilldownModule,
        MemoTextFindFormModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        TipZoomMemoFormModule,
        TipAuditTrailModule,
        TipSfeClockModule,
        TipQaUiModule,
        TipDownloadFileModule,
        TipUidFormModule,
        SpcPastResultsStandaloneModule,
        IpInspectResultComponent
    ],
})
class IpInspectResultModule { }

export { IpInspectResultModule };
