import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { SmPartCertificationComponent } from "./smPartCertification.component";
import { smPartCertificationState } from "./smPartCertification.state";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        PartNumberFindFormModule,
        UIRouterModule.forChild({
          states: [smPartCertificationState]
        }),
    ],
    declarations: [SmPartCertificationComponent],
    exports: []
})
export class SmPartCertificationModule {}
