import { Component, input, output, viewChild, signal, ChangeDetectionStrategy, OnDestroy, TemplateRef } from '@angular/core';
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
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    CommonModule,
    DxPopoverModule
  ]
})
export class TipAttachmentBarListComponent implements OnDestroy {
  // ✨ Signal inputs (backward compatible)
  lang = input<any>();
  attachments = input<ExtendedTipAttachment[]>();
  uniqueId = input<string>();

  // ✨ Signal outputs (backward compatible)
  onOpen = output<any>();
  downloadAttachment = output<ExtendedTipAttachment>();

  // ✨ Signal ViewChild
  dmInfo = viewChild<TemplateRef<any>>('dmInfo');

  // ✨ Internal state as signals
  selectedAttachment = signal<any>(null);
  listVisible = signal(false);
  dmModalData = signal<NameValue[]>([]);

  popOverPosition: PositionConfig;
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

  downloadFile(attachment: ExtendedTipAttachment) {
    this.selectedAttachment.set(attachment);
    this.listVisible.set(false);
    this.downloadAttachment.emit(attachment);
  }

  showDmInfoInModal(attachment: ExtendedTipAttachment) {
    this.listVisible.set(false);
    const currentLang = this.lang();
    this.dmModalData.set([
      {
        "name": currentLang?.DM_NUMBER,
        "value": attachment.dmsn
      },
      {
        "name": currentLang?.DM_REVISION,
        "value": attachment.docRev
      },
      {
        "name": currentLang?.DOCUMENT_REVISION,
        "value": attachment.documentRevision
      },
      {
        "name": currentLang?.TITLE,
        "value": attachment.docTitle
      },
      {
        "name": currentLang?.IDENTIFIER,
        "value": attachment.documentIdentifier
      }]);

    this.restoreTabIndex = removeNegativeTabIndexFromExistingModals();
    const dmInfoTemplate = this.dmInfo();
    this.modalRef = this.bsModalService.show(dmInfoTemplate, {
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

  isVisibleDmInfoIcon(attachment: ExtendedTipAttachment) {
    return (attachment.dmsn != undefined && attachment.dmsn != null && attachment.dmsn != 0);
  }

  toggleListVisible() {
    this.listVisible.update(visible => !visible);
    if (this.listVisible()) {
      this.onOpen.emit(undefined);
    }
  }

  trackByIndex = (i: number) => i;
}
