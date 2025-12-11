import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild , input} from '@angular/core';
import { Enums } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipAttachmentSettings } from '../../tip-attachment-bar.component';
import { TipAttachmentBarService } from '../../tip-attachment-bar.service';
import { AttachmentUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentUpdateRequestDTO.model';
import { ExtendedTipAttachment } from '../../tip-attachment-bar-core.component';

export type TipAttachmentFileRef = {
  name: string,
  fileRef: File,
  attachmentDTO: AttachmentUpdateRequestDTO
}

@Component({
  selector: 'tip-attachment-bar-file-insert',
  templateUrl: './tip-attachment-bar-file-insert.component.html',
  standalone: true
})
export class TipAttachmentBarFileInsertComponent implements OnInit {
  @Input() settings: TipAttachmentSettings;
  lang = input<any>();
  @Input() attachments: ExtendedTipAttachment[];
  
  @Output() saveAttachment = new EventEmitter<ExtendedTipAttachment>()
  
  @ViewChild("fileInput") fileInput: ElementRef;

  enums = new Enums();
  constructor(private messageDialogBoxService: MessageDialogBoxService, private attachmentService: TipAttachmentBarService) { }

  ngOnInit(): void {
  }

  isImageFile(file: File) {
    let filenameSplit = file.name.split(".");
    let fileExtension = filenameSplit[filenameSplit.length - 1];
    let imageFileExtension = ["png", "gif", "jpg", "jpeg", "bmp", "wmf"];
    return imageFileExtension.indexOf(fileExtension.toLowerCase()) > -1;
  }

  isEligibleToCheckImageDimension() {
    return this.settings.validateAttachmentDimension && this.settings.maxWidthSizeOfAttachment > 0 && this.settings.maxHeightSizeOfAttachment > 0;
  }

  isImageDimensionValid(selectedFile: File) {
    return new Promise((resolve) => {
      let img = new Image();
      img.src = window.URL.createObjectURL(selectedFile);
      img.onload = () => {
        if (img.width <= this.settings.maxWidthSizeOfAttachment && img.height <= this.settings.maxHeightSizeOfAttachment) {
          resolve(true);
        } else {
          resolve(false);
          this.showMessageForInvalidWidthAndHeight();
        }
      };
    });
  }

  defaultMessageForInvalidDimension() {
    let message: string = this.lang().THE_ATTACHED_FILE_SIZE_EXCEEDS_THE_MAXIMUM_PIXELS;
    return message.replace("%1%", '' + this.settings.maxWidthSizeOfAttachment)
      .replace("%2%", '' + this.settings.maxHeightSizeOfAttachment)
  }

  showMessageForInvalidWidthAndHeight() {
    const message = this.settings.invalidWidthAndHeightMessage ? this.settings.invalidWidthAndHeightMessage: this.defaultMessageForInvalidDimension();
    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK, this.lang().ERROR + ":")
  }

  fileSelected($event) {
    let selectedFiles: File[] = $event.target.files;
    let fileRefList: TipAttachmentFileRef[] = null;
    let imageDimensionValidPromise = [];
    imageDimensionValidPromise.push(Promise.resolve(true));
    if (selectedFiles) { // converting the file list to array list with populating some other attributes
      fileRefList = [];
      for (let i = 0; i < selectedFiles.length; i++) {
        fileRefList.push({ "name": selectedFiles[i].name, "fileRef": selectedFiles[i], "attachmentDTO": null });
        if (this.isImageFile(selectedFiles[i]) && this.isEligibleToCheckImageDimension()) {
          let promise = this.isImageDimensionValid(selectedFiles[i]);
          imageDimensionValidPromise.push(promise);
        }
      }
    }
    Promise.all(imageDimensionValidPromise).then(res => {
      let isValid = true;
      res.forEach(val => isValid = isValid && val);
      if (isValid) {
        this.attachmentService.uploadFileChecks(
          false,
          fileRefList,
          null,
          this.settings,
          this.lang(),
          this.attachments,
          (attachment) => this.saveAttachment.emit(attachment)
        );
      }
    });
    $event.target.value = null; //JPC 3/16/16 Joe found that inserting the same attachment again does nothing.
  }

  openInput() {
    this.fileInput.nativeElement.click();
  }
}
