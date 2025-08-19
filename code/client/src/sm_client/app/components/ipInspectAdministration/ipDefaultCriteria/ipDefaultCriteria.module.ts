import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DefectLocationFindFormModule } from "../../common/findFormAngular/defectLocationFindForm/defectLocationFindForm.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import IpDefaultCriteria from "./ipDefaultCriteria.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { ipDefaultCriteriaState } from ...;


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        DefectLocationFindFormModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [IpDefaultCriteria]
   
})
class IpDefaultCriteriaModule {};

export { IpDefaultCriteriaModule };