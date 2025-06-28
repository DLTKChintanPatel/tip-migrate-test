import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';;
import {IpInspectResultComponent} from "./ipInspectResult.component";
import {IpInspectResultState} from "./ipInspectResult.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { MemoTextFindFormModule } from "../../common/findFormAngular/memoTextFindForm/memoTextFindForm.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipSfeClockModule } from "../../common/tipSfeClockAngular/tipSfeClock.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipUidFormModule } from "../../common/uidForm/tipUidForm.module";
import { SpcPastResultsStandaloneModule } from "../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetailsStandalone.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        UIRouterModule.forChild({
            states: [
                IpInspectResultState
            ]
        }),
        GridModule,
        TipInfoDrilldownModule,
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
    ],
    declarations: [IpInspectResultComponent]
})
class IpInspectResultModule { }

export { IpInspectResultModule };
