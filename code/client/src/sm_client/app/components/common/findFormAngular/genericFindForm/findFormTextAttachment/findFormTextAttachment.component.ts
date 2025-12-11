import { AfterViewInit, Component, EventEmitter, Input, Output, ViewChild, input } from "@angular/core";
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
    @Input() attachmentSettings: TipAttachmentSettings;
    @Input() editorConfig: Properties;
    @Input() memoText: string;
    @Input() editable: boolean = false;
    @Output() onAttachmentSave = new EventEmitter<number>();
    @Output() memoTextChange = new EventEmitter<string>();
    
    @ViewChild("findFormAttachment") attachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild("findFormHtmlEditor") htmlEditorComponent: DxHtmlEditorComponent;

    constructor() {

    }

    ngAfterViewInit(): void {
        setHtmlConfigToComponent(this.htmlEditorComponent, this.editorConfig);
    }

    attachmentSaveEvent(grp: number) {
        this.onAttachmentSave.emit(grp);
    }

    getAttachmentBarComponent() {
        return this.attachmentBarComponent;
    }

    getHtmlEditorComponent() {
        return this.htmlEditorComponent;
    }
}
