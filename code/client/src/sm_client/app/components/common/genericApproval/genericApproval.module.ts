import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { ReassigneeFindFormModule } from "../findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { GenericApprovalComponent } from "./genericApproval.component";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        ReassigneeFindFormModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        GridModule,
        GenericApprovalComponent
    ],
    exports: [
        GenericApprovalComponent
    ],
})
class GenericApprovalModule { }

export { GenericApprovalModule };