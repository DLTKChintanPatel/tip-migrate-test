import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { ExtendedTipAttachment } from '../tip-attachment-bar-core.component';
import { TipAttachmentBarService } from '../tip-attachment-bar.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'tip-attachment-bar-content',
  templateUrl: './tip-attachment-bar-content.component.html',
  styleUrls: ['./tip-attachment-bar-content.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    CommonModule
  ]
})
export class TipAttachmentBarContentComponent {
  // ✨ Signal inputs (backward compatible)
  attachments = input<ExtendedTipAttachment[]>();
  lang = input<any>();
  uniqueId = input<string>();

  // ✨ Signal output (backward compatible)
  downloadAttachment = output<ExtendedTipAttachment>();

  constructor(private attachmentService: TipAttachmentBarService) { }

  downloadFile(attachment: ExtendedTipAttachment) {
    this.downloadAttachment.emit(attachment);
  }

  isFileLink(attachment: ExtendedTipAttachment) {
    return (
        !attachment.filename
        || attachment.filename.includes('file:///')
        || attachment.filename.substring(1, 3) === ':\\'
      )
  }

  fileLinkTitle(attachment: ExtendedTipAttachment) {
    let title = ""
    if(attachment.filename) {
      title = attachment.filename.includes('file:///') ? attachment.filename.substring('file:///'.length) : attachment.filename;
      title += " - ";
    }
    const currentLang = this.lang();
    title += currentLang?.CLICK_TO_COPY_A_LINK_TO_THIS_DOCUMENT;
    return title;
  }

}
