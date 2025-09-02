import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { AttachmentUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentUpdateRequestDTO.model';
import { Enums } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { removeNegativeTabIndexFromExistingModals } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ExtendedTipAttachment } from '../../tip-attachment-bar-core.component';
import { TipAttachmentSettings } from '../../tip-attachment-bar.component';
import { TipAttachmentBarService } from '../../tip-attachment-bar.service';
import { first } from 'rxjs/operators'
import { FormsModule } from '@angular/forms';

const FILE_URL_PREFIX = "file:///"

@Component({
  selector: 'tip-attachment-bar-link-url',
  templateUrl: './tip-attachment-bar-link-url.component.html',
  styleUrls: ['./tip-attachment-bar-link-url.component.scss'],
  standalone: true,
  imports: [
    FormsModule
  ]
})
export class TipAttachmentBarLinkUrlComponent implements OnInit, OnDestroy {
  url: string;
  enums: Enums
  allPromisesUsedForSave: Promise<any>[] = [];
  modalRef: BsModalRef<unknown>;
  restoreTabIndex: Function;

  @Input() vari: any[];
  @Input() forFileUrl?: boolean;
  @Input() settings?: TipAttachmentSettings;
  @Output() saveAttachment = new EventEmitter<ExtendedTipAttachment>();
  @ViewChild('inputModal') inputModal: TemplateRef<any>;

  constructor(private messageDialogService: MessageDialogBoxService, private tipAttachmentBarService: TipAttachmentBarService, private bsModalService: BsModalService) {
    this.enums = new Enums();
  }
  ngOnDestroy(): void {
    if (this.restoreTabIndex) {
      this.restoreTabIndex();
    }
  }

  ngOnInit(): void {
  }

  okClicked(): void {
    this.modalRef.hide();
    this.url = this.trimQuotesFromBothEndsForWindows(this.url);
    if (this.forFileUrl) {
      this.linkFileChecks();
    } else {
      this.linkUrlChecks();
    }
  }

  cancelClicked(): void {
    this.modalRef.hide();
  }

  showModal(): void {
    this.url = "";
    this.restoreTabIndex = removeNegativeTabIndexFromExistingModals();
    this.modalRef = this.bsModalService.show(this.inputModal, {
      class: "modal-sm",
      keyboard: true,
      ignoreBackdropClick: true,
      animated: false
    });
    this.modalRef.onHidden
      .pipe(first());
      .subscribe(() => {
        if (this.restoreTabIndex) {
          this.restoreTabIndex();
        }
        this.restoreTabIndex = null;
      });
  }

  linkUrlChecks(): void {
    if (this.url.indexOf(FILE_URL_PREFIX) === 0) {
      this.messageDialogService.show(this.vari[0].ATTEMPTED_TO_ENTER_LOCAL_PATH_AS_WEB_ADDRESS, this.enums.MESSAGE_DIALOG_BOX.OK, this.vari[0].WARNING);
      return;
    }
    this.linkCommonChecks(this.url);
  }

  linkFileChecks(): void {
    this.linkCommonChecks(this.url.startsWith(FILE_URL_PREFIX) ? this.url : `${FILE_URL_PREFIX}${this.url}`);
  }

  linkCommonChecks(url: string): void {
    let params: AttachmentUpdateRequestDTO = {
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
    this.tipAttachmentBarService.doProprietaryCheck(this.settings, this.vari);
      .then((proprietary: string) => {
        params.proprietary = proprietary;
        this.linkUrl(params);
      });
  }

  linkUrl(params: AttachmentUpdateRequestDTO): void {
    const promise = this.tipAttachmentBarService.linkUrl(params);
      .then(response => {
        params.atSn = response.atSn;
        params.atRev = response.atRev;
        params.attachmentGrp = response.attachmentGrp;
        const attachment = this.tipAttachmentBarService.convertUploadRequestToExtendedAttachment(params);
        this.saveAttachment.emit(attachment);
      })
      .catch(err => {
        let message = err.message ? err.message : err;
        this.messageDialogService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK, this.vari[0].ERROR + ":");
        console.log(err);
      })
    this.allPromisesUsedForSave.push(promise);
  }

  async complete(): Promise<void> {
    try {
      await Promise.all(this.allPromisesUsedForSave);
    } catch (ex) {
      console.log(ex);
    }
  }

  trimQuotesFromBothEndsForWindows(str: string): string {
    // Remove leading/trailing double quotes for windows environment
    const platform = navigator.userAgent.toLowerCase();
    if (platform.includes('win')) {
      str = str.replace(/^["]+|["]+$/g, '');
    }
    return str;
  }

}
