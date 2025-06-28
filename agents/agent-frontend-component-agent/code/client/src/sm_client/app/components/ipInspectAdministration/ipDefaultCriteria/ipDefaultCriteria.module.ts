import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DefectLocationFindFormModule } from "../../common/findFormAngular/defectLocationFindForm/defectLocationFindForm.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import IpDefaultCriteria from "./ipDefaultCriteria.component";
import { ipDefaultCriteriaState } from "./ipDefaultCriteria.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        DefectLocationFindFormModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
            states: [
                ipDefaultCriteriaState
            ]
        })
    ],
    declarations: [IpDefaultCriteria]
   
})
class IpDefaultCriteriaModule {};

export { IpDefaultCriteriaModule };