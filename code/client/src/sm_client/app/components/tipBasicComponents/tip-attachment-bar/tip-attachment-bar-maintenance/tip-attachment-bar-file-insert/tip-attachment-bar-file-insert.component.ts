import { Component, ElementRef, input, output, viewChild, ChangeDetectionStrategy } from '@angular/core';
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
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class TipAttachmentBarFileInsertComponent {
  // ✨ Signal inputs (backward compatible)
  settings = input<TipAttachmentSettings>();
  lang = input<any>();
  attachments = input<ExtendedTipAttachment[]>();

  // ✨ Signal outputs (backward compatible)
  saveAttachment = output<ExtendedTipAttachment>();

  // ✨ Signal ViewChild
  fileInput = viewChild<ElementRef>('fileInput');

  enums = new Enums();
  constructor(private messageDialogBoxService: MessageDialogBoxService, private attachmentService: TipAttachmentBarService) { }

  isImageFile(file: File) {
    let filenameSplit = file.name.split(".");
    let fileExtension = filenameSplit[filenameSplit.length - 1];
    let imageFileExtension = ["png", "gif", "jpg", "jpeg", "bmp", "wmf"];
    return imageFileExtension.indexOf(fileExtension.toLowerCase()) > -1;
  }

  isEligibleToCheckImageDimension() {
    const currentSettings = this.settings();
    return currentSettings.validateAttachmentDimension && currentSettings.maxWidthSizeOfAttachment > 0 && currentSettings.maxHeightSizeOfAttachment > 0;
  }

  isImageDimensionValid(selectedFile: File) {
    return new Promise((resolve) => {
      let img = new Image();
      img.src = window.URL.createObjectURL(selectedFile);
      img.onload = () => {
        const currentSettings = this.settings();
        if (img.width <= currentSettings.maxWidthSizeOfAttachment && img.height <= currentSettings.maxHeightSizeOfAttachment) {
          resolve(true);
        } else {
          resolve(false);
          this.showMessageForInvalidWidthAndHeight();
        }
      };
    });
  }

  defaultMessageForInvalidDimension() {
    const currentLang = this.lang();
    const currentSettings = this.settings();
    let message: string = currentLang?.THE_ATTACHED_FILE_SIZE_EXCEEDS_THE_MAXIMUM_PIXELS;
    return message.replace("%1%", '' + currentSettings.maxWidthSizeOfAttachment)
      .replace("%2%", '' + currentSettings.maxHeightSizeOfAttachment)
  }

  showMessageForInvalidWidthAndHeight() {
    const currentSettings = this.settings();
    const currentLang = this.lang();
    const message = currentSettings.invalidWidthAndHeightMessage ? currentSettings.invalidWidthAndHeightMessage: this.defaultMessageForInvalidDimension();
    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK, currentLang?.ERROR + ":")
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
          this.settings(),
          this.lang(),
          this.attachments(),
          (attachment) => this.saveAttachment.emit(attachment)
        );
      }
    });
    $event.target.value = null; //JPC 3/16/16 Joe found that inserting the same attachment again does nothing.
  }

  openInput() {
    const fileInputElement = this.fileInput();
    fileInputElement?.nativeElement.click();
  }
}
