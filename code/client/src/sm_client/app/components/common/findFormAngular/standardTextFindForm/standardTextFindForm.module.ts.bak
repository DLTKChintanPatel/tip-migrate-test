import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { StandardTextFindFormComponent } from "./standardTextFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { FindFormTextAttachmentModule } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        FindFormModule,
        CommonModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        FindFormTextAttachmentModule,
        DxHtmlEditorModule,
        StandardTextFindFormComponent
    ],
    exports: [
        StandardTextFindFormComponent
    ],
})
class StandardTextFindFormModule { }

export { StandardTextFindFormModule };
