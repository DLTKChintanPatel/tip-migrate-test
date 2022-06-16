import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { PositionConfig } from 'devextreme/animation/position';
import { ExtendedTipAttachment } from '../tip-attachment-bar-core.component';

@Component({
  selector: 'tip-attachment-bar-list',
  templateUrl: './tip-attachment-bar-list.component.html',
  styleUrls: ['./tip-attachment-bar-list.component.scss']
})
export class TipAttachmentBarListComponent implements OnInit {
  @Input() vari: any;
  @Input() attachments: ExtendedTipAttachment[]
  @Output() onOpen = new EventEmitter<any>()
  selectedAttachment: any;
  listVisible: boolean = false;
  popOverPosition: PositionConfig;

  constructor() {
    this.popOverPosition = {
      my: 'left top',
      at: 'left bottom',
      collision: 'fit flip'
    }
  }

  ngOnInit(): void {
  }

  downloadFile(attachment) {
    this.selectedAttachment = attachment;
  }

  showDmInfoInModal(attachment) {
    
  }

  isVisibleDmInfoIcon(attachment) {
      return (attachment.dmsn != undefined && attachment.dmsn != null && attachment.dmsn != 0);
  }

  toggleListVisible() {
    this.listVisible = !this.listVisible;
    if(this.listVisible) {
      this.onOpen.emit();
    }
  }
}
