import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { chProcessReportTypeIntroductionState } from './chProcessReportTypeIntroduction.state';
import { ChProcessReportTypeIntroduction } from './chProcessReportTypeIntroduction.component';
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
                chProcessReportTypeIntroductionState
            ]
        }),
        TipZoomMemoFormModule,
        DxHtmlEditorModule,
    ],
  declarations: [ChProcessReportTypeIntroduction]
})
class ChProcessReportTypeIntroductionModule { }

export { ChProcessReportTypeIntroductionModule };
