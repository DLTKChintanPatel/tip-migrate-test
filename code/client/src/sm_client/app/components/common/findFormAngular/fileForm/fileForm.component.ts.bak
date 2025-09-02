import { AfterViewInit, Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { makeModalResizableAndDraggable } from 'src/sm_client/app/utils/htmlComponentUtils';
import { FindFormTextAttachmentComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormTextAttachment/findFormTextAttachment.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { NgxDropzoneModule } from 'ngx-dropzone';

@Component({
    selector: 'tip-file-form',
    templateUrl: './fileForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormTextAttachmentComponent,
        LoginIdFindFormComponent,
        NgxDropzoneModule
    ]
})
export class FileFormComponent implements AfterViewInit{
    @Input() lang: any;
    @Input() fileParams: FileFormParamsType;
    @Output() onSubmitClicked = new EventEmitter<FileFormSubmitEvent>();

    @ViewChild('fileFormElement', { static: false }) fileFormElement: ElementRef;
    files: File[] = [];
    messageDialogBoxService: MessageDialogBoxService;
    constructor(messageDialogBoxService: MessageDialogBoxService) {
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngAfterViewInit(): void {
        makeModalResizableAndDraggable(this.fileFormElement.nativeElement);
    }

    onSelect(event) {
        console.log(event);
        if(!this.fileParams.multi) {
            while(this.files.length) {
                this.files.pop();
            }
        }
        this.files.push(event.addedFiles[0]);
        if(this.fileParams.nameMatch) {
            if (this.files[0].name !== this.fileParams.nameMatch ) {
                let indexOfExtension =  this.fileParams.nameMatch.lastIndexOf('.');
                let filename = this.fileParams.nameMatch.substring(0, indexOfExtension);
                let extension = this.fileParams.nameMatch.substring(indexOfExtension + 1);
                let newFileParams;
                if (extension == extension.toUpperCase()) {
                    newFileParams = filename + '.' + extension.toLowerCase();
                } else {
                    newFileParams = filename + '.' + extension.toUpperCase();
                }
                if (this.files[0].name !== newFileParams) {
                    this.messageDialogBoxService.show(this.fileParams.nameError, new Enums().MESSAGE_DIALOG_BOX.OK);
                    while(this.files.length) {
                        this.files.pop();
                    }
                }
            }
        }
    }
    
    onRemove(event) {
        console.log(event);
        this.files.splice(this.files.indexOf(event), 1);
    }

    submitFiles() {
        this.onSubmitClicked.emit(this.files);
        ($(this.fileFormElement.nativeElement) as any).modal('hide');
    }

    openFileForm() {
        this.files = [];
        ($(this.fileFormElement.nativeElement) as any).modal('show');
    }

    cancelFiles() {
		($(this.fileFormElement.nativeElement) as any).modal('hide');
	}
}

export type FileFormSubmitEvent = File[];

export interface FileFormParamsType {
    multi?: boolean,
    nameMatch?: string,
    nameError?: string,
}

