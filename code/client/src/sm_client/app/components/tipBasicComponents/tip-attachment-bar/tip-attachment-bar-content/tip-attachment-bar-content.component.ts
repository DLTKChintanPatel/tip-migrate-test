import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'tip-attachment-bar-content',
  templateUrl: './tip-attachment-bar-content.component.html',
  styleUrls: ['./tip-attachment-bar-content.component.scss']
})
export class TipAttachmentBarContentComponent implements OnInit {
  @Input() attachments: any[];
  @Input() vari: any[];
  constructor() { }

  ngOnInit(): void {
  }

  downloadFile(attachment) {

  }

  redirectToUrl(attachment) {
    if (attachment.filename.indexOf('http://') === 0 || attachment.filename.indexOf('https://') === 0 || attachment.filename.indexOf('ftp://') === 0) {
        window.open(attachment.filename);
    } else {
      this.copyToClipboard(attachment);
    }
  }

  copyToClipboard(attachment) {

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
    title += this.vari[0].CLICK_TO_COPY_A_LINK_TO_THIS_DOCUMENT
    return title
  }

}
