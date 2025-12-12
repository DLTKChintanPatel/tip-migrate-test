import { Component, EventEmitter, Input, OnInit, Output , input} from '@angular/core';
import { ExtendedTipAttachment } from '../tip-attachment-bar-core.component';
import { TipAttachmentBarService } from '../tip-attachment-bar.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'tip-attachment-bar-content',
  templateUrl: './tip-attachment-bar-content.component.html',
  styleUrls: ['./tip-attachment-bar-content.component.scss'],
  standalone: true,
  imports: [
    CommonModule
  ]
})
export class TipAttachmentBarContentComponent implements OnInit {
  @Input() attachments: ExtendedTipAttachment[];
  lang = input<any>();
  @Input() uniqueId: string;
  @Output() downloadAttachment = new EventEmitter<ExtendedTipAttachment>()

  constructor(private attachmentService: TipAttachmentBarService) { }

  ngOnInit(): void {
  }

  downloadFile(attachment: ExtendedTipAttachment) {
    this.downloadAttachment.emit(attachment);
  }

  isFileLink(attachment) {
    return (
        !attachment.filename
        || attachment.filename.includes('file:///') 
        || attachment.filename.substring(1, 3) === ':\\'
      )
  }

  fileLinkTitle(attachment) {
    let title = ""
    if(attachment.filename) {
      title = attachment.filename.includes('file:///') ? attachment.filename.substring('file:///'.length) : attachment.filename;
      title += " - ";
    }
    title += this.lang().CLICK_TO_COPY_A_LINK_TO_THIS_DOCUMENT
    return title
  }

}
