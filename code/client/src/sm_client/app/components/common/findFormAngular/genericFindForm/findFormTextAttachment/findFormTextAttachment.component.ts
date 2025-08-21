import { AfterViewInit, Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { setHtmlConfigToComponent } from '../../../../../utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { Properties } from "devextreme/ui/html_editor";

@Component({
	selector: 'find-form-text-attachment',
	templateUrl: './findFormTextAttachment.html',
    standalone: false
})
export class FindFormTextAttachmentComponent implements AfterViewInit{
    @Input() lang: Map<string, string>;
    @Input() attachmentSettings: TipAttachmentSettings;
    @Input() editorConfig: Properties;
    @Input() memoText: string;
    @Input() editable: boolean = false;
    vari: any[] = [];    
    @Output() onAttachmentSave = new EventEmitter<number>();
    @Output() memoTextChange = new EventEmitter<string>();
    
    @ViewChild("findFormAttachment") attachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild("findFormHtmlEditor") htmlEditorComponent: DxHtmlEditorComponent;

    constructor() {
      
    }

    ngOnInit(): void {
        this.vari.push(this.lang);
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
}// Missing CommonModule export
