import { NgModule  } from "@angular/core";
import { DxHtmlEditorModule } from "devextreme-angular/ui/html-editor";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { FindFormTextAttachmentComponent  } from './findFormTextAttachment.component';

@NgModule({
    imports: [
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        FindFormTextAttachmentComponent
    ],
    exports: [
        FindFormTextAttachmentComponent
    ],
})
class FindFormTextAttachmentModule { }

export { FindFormTextAttachmentModule };