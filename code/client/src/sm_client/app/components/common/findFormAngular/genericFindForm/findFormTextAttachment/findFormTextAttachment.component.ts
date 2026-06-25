import { AfterViewInit, Component, EventEmitter, Output, input, model, viewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { setHtmlConfigToComponent } from '../../../../../utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { Properties } from "devextreme/ui/html_editor";

@Component({
	selector: 'find-form-text-attachment',
	templateUrl: './findFormTextAttachment.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent
    ]
})
export class FindFormTextAttachmentComponent implements AfterViewInit{
    lang = input<Map<string, string>>();
    attachmentSettings = model<TipAttachmentSettings>();
    editorConfig = input<Properties>();
    memoText = model<string>();
    editable = input<boolean>(false);
    @Output() onAttachmentSave = new EventEmitter<number>();

    attachmentBarComponent = viewChild<TipAttachmentBarComponent>("findFormAttachment");
    htmlEditorComponent = viewChild<DxHtmlEditorComponent>("findFormHtmlEditor");

    constructor() {

    }

    ngAfterViewInit(): void {
        setHtmlConfigToComponent(this.htmlEditorComponent(), this.editorConfig());
    }

    attachmentSaveEvent(grp: number) {
        this.onAttachmentSave.emit(grp);
    }

    getAttachmentBarComponent() {
        return this.attachmentBarComponent();
    }

    getHtmlEditorComponent() {
        return this.htmlEditorComponent();
    }
}
