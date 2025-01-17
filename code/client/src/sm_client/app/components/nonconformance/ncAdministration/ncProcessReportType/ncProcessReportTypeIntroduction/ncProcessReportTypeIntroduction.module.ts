import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { ncProcessReportTypeIntroductionState } from './ncProcessReportTypeIntroduction.state';
import { NcProcessReportTypeIntroduction } from './ncProcessReportTypeIntroduction.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {TipAttributeDirectivesModule} from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {TipZoomMemoFormModule} from "../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import {DxHtmlEditorModule} from "devextreme-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                ncProcessReportTypeIntroductionState
            ]
        }),
        TipZoomMemoFormModule,
        DxHtmlEditorModule,
    ],
  declarations: [NcProcessReportTypeIntroduction]
})
class NcProcessReportTypeIntroductionModule { }

export { NcProcessReportTypeIntroductionModule };
