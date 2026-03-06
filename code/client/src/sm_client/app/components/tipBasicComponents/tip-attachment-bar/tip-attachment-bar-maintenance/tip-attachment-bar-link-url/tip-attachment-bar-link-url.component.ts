import { Component, input, output, viewChild, signal, ChangeDetectionStrategy, OnDestroy, TemplateRef } from '@angular/core';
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
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    FormsModule
  ]
})
export class TipAttachmentBarLinkUrlComponent implements OnDestroy {
  // ✨ Signal inputs (backward compatible)
  lang = input<any>();
  forFileUrl = input<boolean>();
  settings = input<TipAttachmentSettings>();

  // ✨ Signal outputs (backward compatible)
  saveAttachment = output<ExtendedTipAttachment>();

  // ✨ Signal ViewChild
  inputModal = viewChild<TemplateRef<any>>('inputModal');

  // ✨ Internal state as signals
  url = signal<string>("");

  enums: Enums
  allPromisesUsedForSave: Promise<any>[] = [];
  modalRef: BsModalRef<unknown>;
  restoreTabIndex: Function;

  constructor(private messageDialogService: MessageDialogBoxService, private tipAttachmentBarService: TipAttachmentBarService, private bsModalService: BsModalService) {
    this.enums = new Enums();
  }
  ngOnDestroy(): void {
    if (this.restoreTabIndex) {
      this.restoreTabIndex();
    }
  }

  okClicked(): void {
    this.modalRef.hide();
    const trimmedUrl = this.trimQuotesFromBothEndsForWindows(this.url());
    this.url.set(trimmedUrl);
    if (this.forFileUrl()) {
      this.linkFileChecks();
    } else {
      this.linkUrlChecks();
    }
  }

  cancelClicked(): void {
    this.modalRef.hide();
  }

  showModal(): void {
    this.url.set("");
    this.restoreTabIndex = removeNegativeTabIndexFromExistingModals();
    const inputModalTemplate = this.inputModal();
    this.modalRef = this.bsModalService.show(inputModalTemplate, {
      class: "modal-sm",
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

  linkUrlChecks(): void {
    const currentUrl = this.url();
    const currentLang = this.lang();
    if (currentUrl.indexOf(FILE_URL_PREFIX) === 0) {
      this.messageDialogService.show(currentLang?.ATTEMPTED_TO_ENTER_LOCAL_PATH_AS_WEB_ADDRESS, this.enums.MESSAGE_DIALOG_BOX.OK, currentLang?.WARNING);
      return;
    }
    this.linkCommonChecks(currentUrl);
  }

  linkFileChecks(): void {
    const currentUrl = this.url();
    this.linkCommonChecks(currentUrl.startsWith(FILE_URL_PREFIX) ? currentUrl : `${FILE_URL_PREFIX}${currentUrl}`);
  }

  linkCommonChecks(url: string): void {
    const currentSettings = this.settings();
    let params: AttachmentUpdateRequestDTO = {
      "updateKind": "Insert",
      "moduleType": currentSettings.moduleType,
      "filename": url,
      "attachmentGrp": currentSettings.attachmentGrp,
      "storeFile": "F",
      "storeDoc": "F",
      "businessUnit": currentSettings.businessUnit,
      "dmsnBusinessUnit": currentSettings.businessUnit,
      "docViewed": "F",
      "reuseAttachGrp": currentSettings.reuseAttachGrp ? currentSettings.reuseAttachGrp : false,
      "attachment": "",
      "proprietary": "F"
    };
    this.tipAttachmentBarService.doProprietaryCheck(currentSettings, this.lang())
      .then((proprietary: string) => {
        params.proprietary = proprietary;
        this.linkUrl(params);
      });
  }

  linkUrl(params: AttachmentUpdateRequestDTO): void {
    const promise = this.tipAttachmentBarService.linkUrl(params)
      .then(response => {
        params.atSn = response.atSn;
        params.atRev = response.atRev;
        params.attachmentGrp = response.attachmentGrp;
        const attachment = this.tipAttachmentBarService.convertUploadRequestToExtendedAttachment(params);
        this.saveAttachment.emit(attachment);
      })
      .catch(err => {
        let message = err.message ? err.message : err;
        const currentLang = this.lang();
        this.messageDialogService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK, currentLang?.ERROR + ":")
        console.log(err);
      })
    this.allPromisesUsedForSave.push(promise);
  }

  async complete(): Promise<void> {
    try {
      await Promise.all(this.allPromisesUsedForSave)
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
