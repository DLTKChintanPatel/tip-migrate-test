import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, TemplateRef, ViewChild , input} from '@angular/core';
import { PositionConfig } from 'devextreme/animation/position';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { removeNegativeTabIndexFromExistingModals } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ExtendedTipAttachment } from '../tip-attachment-bar-core.component';
import { first } from 'rxjs/operators'
import { CommonModule } from '@angular/common';
import { DxPopoverModule } from 'devextreme-angular';

type NameValue = {
  name: string,
  value: any
}

@Component({
  selector: 'tip-attachment-bar-list',
  templateUrl: './tip-attachment-bar-list.component.html',
  styleUrls: ['./tip-attachment-bar-list.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DxPopoverModule
  ]
})
export class TipAttachmentBarListComponent implements OnInit, OnDestroy {
  lang = input<any>();
  @Input() attachments: ExtendedTipAttachment[]
  @Input() uniqueId: string;
  @Output() onOpen = new EventEmitter<any>()
  @Output() downloadAttachment = new EventEmitter<ExtendedTipAttachment>()

  @ViewChild('dmInfo') dmInfo: TemplateRef<any>;

  selectedAttachment: any;
  listVisible: boolean = false;
  popOverPosition: PositionConfig;
  dmModalData: NameValue[] = [];
  modalRef: BsModalRef;
  restoreTabIndex: Function;

  constructor(private bsModalService: BsModalService) {
    this.popOverPosition = {
      my: 'left top',
      at: 'left bottom',
      collision: 'fit flip'
    }
  }
  ngOnDestroy(): void {
    if (this.restoreTabIndex) {
      this.restoreTabIndex();
    }
  }

  ngOnInit(): void {
  }

  downloadFile(attachment: ExtendedTipAttachment) {
    this.selectedAttachment = attachment;
    this.listVisible = false;
    this.downloadAttachment.emit(attachment);
  }

  showDmInfoInModal(attachment: ExtendedTipAttachment) {
    this.listVisible = false;
    this.dmModalData = [
      {
        "name": this.lang().DM_NUMBER,
        "value": attachment.dmsn
      },
      {
        "name": this.lang().DM_REVISION,
        "value": attachment.docRev
      },
      {
        "name": this.lang().DOCUMENT_REVISION,
        "value": attachment.documentRevision
      },
      {
        "name": this.lang().TITLE,
        "value": attachment.docTitle
      },
      {
        "name": this.lang().IDENTIFIER,
        "value": attachment.documentIdentifier
      }];

    this.restoreTabIndex = removeNegativeTabIndexFromExistingModals();
    this.modalRef = this.bsModalService.show(this.dmInfo, {
      class: "modal-md",
      keyboard: true,
      ignoreBackdropClick: true,
      animated: false
    });
    this.modalRef.onHidden
      .pipe(first())
      .subscribe(() => {
        if (this.restoreTabIndex) {
          this.restoreTabIndex();
        }
        this.restoreTabIndex = null;
      });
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
