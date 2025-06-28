import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { StandardTextFindFormComponent } from "./standardTextFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { FindFormTextAttachmentModule } from "../genericFindForm/findFormTextAttachment/findFormTextAttachment.module";


@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
FindFormTextAttachmentModule,
 DxHtmlEditorModule

    ],
    declarations: [
        StandardTextFindFormComponent
    ],
    exports: [
        StandardTextFindFormComponent
    ]
})
class StandardTextFindFormModule { }

export { StandardTextFindFormModule };
