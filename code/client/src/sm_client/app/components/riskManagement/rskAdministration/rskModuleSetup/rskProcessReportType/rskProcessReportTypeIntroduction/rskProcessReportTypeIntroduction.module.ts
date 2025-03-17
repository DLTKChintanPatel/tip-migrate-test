import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { rskProcessReportTypeIntroductionState } from './rskProcessReportTypeIntroduction.state';
import { RskProcessReportTypeIntroduction } from './rskProcessReportTypeIntroduction.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {TipZoomMemoFormModule} from "../../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import {DxHtmlEditorModule} from "devextreme-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                rskProcessReportTypeIntroductionState
            ]
        }),
        TipZoomMemoFormModule,
        DxHtmlEditorModule,
    ],
  declarations: [RskProcessReportTypeIntroduction]
})
class RskProcessReportTypeIntroductionModule { }

export { RskProcessReportTypeIntroductionModule };
