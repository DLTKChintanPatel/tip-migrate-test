import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { PositionConfig } from 'devextreme/animation/position';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ExtendedTipAttachment } from '../tip-attachment-bar-core.component';

type NameValue = {
  name: string,
  value: any
}

@Component({
  selector: 'tip-attachment-bar-list',
  templateUrl: './tip-attachment-bar-list.component.html',
  styleUrls: ['./tip-attachment-bar-list.component.scss']
})
export class TipAttachmentBarListComponent implements OnInit {
  @Input() vari: any;
  @Input() attachments: ExtendedTipAttachment[]
  @Output() onOpen = new EventEmitter<any>()
  @Output() downloadAttachment = new EventEmitter<ExtendedTipAttachment>()

  @ViewChild('dmInfo') dmInfo: ElementRef;

  selectedAttachment: any;
  listVisible: boolean = false;
  popOverPosition: PositionConfig;
  dmModalData: NameValue[] = [];

  constructor() {
    this.popOverPosition = {
      my: 'left top',
      at: 'left bottom',
      collision: 'fit flip'
    }
  }

  ngOnInit(): void {
  }

  downloadFile(attachment: ExtendedTipAttachment) {
    this.selectedAttachment = attachment;
    this.downloadAttachment.emit(attachment);
  }

  showDmInfoInModal(attachment: ExtendedTipAttachment) {
    this.dmModalData = [
      {
        "name": this.vari[0].DM_NUMBER,
        "value": attachment.dmsn
      },
      {
        "name": this.vari[0].DM_REVISION,
        "value": attachment.docRev
      },
      {
        "name": this.vari[0].DOCUMENT_REVISION,
        "value": attachment.documentRevision
      },
      {
        "name": this.vari[0].TITLE,
        "value": attachment.docTitle
      },
      {
        "name": this.vari[0].IDENTIFIER,
        "value": attachment.documentIdentifier
      }];
    showModal(this.dmInfo.nativeElement);
  }

  isVisibleDmInfoIcon(attachment) {
    return (attachment.dmsn != undefined && attachment.dmsn != null && attachment.dmsn != 0);
  }

  toggleListVisible() {
    this.listVisible = !this.listVisible;
    if (this.listVisible) {
      this.onOpen.emit();
    }
  }
}
