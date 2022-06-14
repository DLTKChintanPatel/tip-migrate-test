import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import Enums from 'src/sm_client/app/components/common/enums';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipAttachmentSettings } from '../../tip-attachment-bar.component';
import { TipAttachmentBarService } from '../../tip-attachment-bar.service';

const FILE_URL_PREFIX = "file:///"

@Component({
  selector: 'tip-attachment-bar-link-url',
  templateUrl: './tip-attachment-bar-link-url.component.html',
  styleUrls: ['./tip-attachment-bar-link-url.component.scss']
})
export class TipAttachmentBarLinkUrlComponent implements OnInit {
  url: string;
  enums: Enums
  allPromisesUsedForSave: Promise<any>[] = [];
  @Input() vari: any[];
  @Input() forFileUrl?: boolean;
  @Input() settings?: TipAttachmentSettings;
  @Output() saveAttachment = new EventEmitter<any>();
  @ViewChild('inputModal') inputModal: ElementRef;
  constructor(private messageDialogService: MessageDialogBoxService, private tipAttachmentBarService: TipAttachmentBarService) {
    this.enums = new Enums();
  }

  ngOnInit(): void {
  }

  okClicked() {
    hideModal(this.inputModal.nativeElement);
    if (this.forFileUrl) {
      this.linkFileChecks();
    } else {
      this.linkUrlChecks();
    }
  }

  cancelClicked() {
    hideModal(this.inputModal.nativeElement);
  }

  showModal() {
    this.url = "";
    showModal(this.inputModal.nativeElement);
  }

  linkUrlChecks() {
    if (this.url.indexOf(FILE_URL_PREFIX) === 0) {
      this.messageDialogService.show(this.vari[0].ATTEMPTED_TO_ENTER_LOCAL_PATH_AS_WEB_ADDRESS, this.enums.MESSAGE_DIALOG_BOX.OK, this.vari[0].WARNING);
      return;
    }
    this.linkCommonChecks(this.url);
  }

  linkFileChecks() {
    this.linkCommonChecks(this.url.startsWith(FILE_URL_PREFIX) ? this.url : `${FILE_URL_PREFIX}${this.url}`);
  }

  linkCommonChecks(url) {
    let params = {
      "updateKind": "Insert",
      "moduleType": this.settings.moduleType,
      "filename": url,
      "attachmentGrp": this.settings.attachmentGrp,
      "storeFile": "F",
      "storeDoc": "F",
      "businessUnit": this.settings.businessUnit,
      "dmsnBusinessUnit": this.settings.businessUnit,
      "docViewed": "F",
      "reuseAttachGrp": this.settings.reuseAttachGrp ? this.settings.reuseAttachGrp : false,
      "attachment": "",
      "proprietary": "F"
    };
    if (this.settings.allowProprietary && this.settings.canShowProprietary) {
      this.messageDialogService.show(this.vari[0].IS_THIS_ATTACHMENT_PROPRIETARY_OR_EXPORT_RESTRICTED, this.enums.MESSAGE_DIALOG_BOX.YESNO, this.vari[0].WARNING).then((res) => {
        params.proprietary = res == this.enums.MESSAGE_DIALOG_BOX.YES ? "T" : "F";
        this.linkUrl(params);
      });
    } else {
      this.linkUrl(params);
    }
  }

  linkUrl(params) {
    const promise = this.tipAttachmentBarService.linkUrl(params)
      .then(response => {
        params.atSn = response.atSn;
        params.atRev = response.atRev;
        params.attachmentGrp = response.attachmentGrp;
        this.saveAttachment.emit(params);
      })
      .catch(err => {
        let message = err.message ? err.message : err;
        this.messageDialogService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK, this.vari[0].ERROR + ":")
        console.log(err);
      })
    this.allPromisesUsedForSave.push(promise);
  }

  async complete() {
    try {
      await Promise.all(this.allPromisesUsedForSave)
    } catch (ex) {
      console.log(ex);
    }
  }

}
