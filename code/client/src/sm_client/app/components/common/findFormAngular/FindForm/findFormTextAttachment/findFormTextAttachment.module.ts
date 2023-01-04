import { NgModule } from "@angular/core";
import { DxHtmlEditorModule } from "devextreme-angular/ui/html-editor";
import { TipAttachmentBarModule } from "../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { FindFormTextAttachmentComponent } from "./findFormTextAttachment.component";

@NgModule({
    imports: [
        TipAttachmentBarModule,
        DxHtmlEditorModule,
    ],
    declarations: [FindFormTextAttachmentComponent],
    exports: [
        FindFormTextAttachmentComponent
    ]
})
class FindFormTextAttachmentModule { }

export { FindFormTextAttachmentModule };