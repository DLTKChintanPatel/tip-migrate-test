import { Component, input, output, viewChild, signal, ChangeDetectionStrategy, OnDestroy, TemplateRef, effect } from '@angular/core';
import { DmDocumentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dmDocumentFindForm/dmDocumentFindForm.component';
import { DMDocumentDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentDTO.model';
import { TipAttachmentSettings } from '../../tip-attachment-bar.component';
import { removeNegativeTabIndexFromExistingModals } from 'src/sm_client/app/utils/htmlComponentUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipAttachmentBarService } from '../../tip-attachment-bar.service';
import { ExtendedTipAttachment } from '../../tip-attachment-bar-core.component';
import { ApplyDMTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/applyDMTemplateRequestDTO.model';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { first } from 'rxjs/operators'
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'tip-attachment-bar-dm-insert',
    templateUrl: './tip-attachment-bar-dm-insert.component.html',
    styleUrls: ['./tip-attachment-bar-dm-insert.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [CommonModule, FormsModule, DmDocumentFindFormComponent]
})
export class TipAttachmentBarDmInsertComponent implements OnDestroy {
    // ✨ Signal inputs (backward compatible)
    lang = input<any>();
    settings = input<TipAttachmentSettings>();

    // ✨ Signal outputs (backward compatible)
    saveAttachment = output<ExtendedTipAttachment>();

    // ✨ Signal ViewChildren
    dmDocumentFindFormElement = viewChild<DmDocumentFindFormComponent>(DmDocumentFindFormComponent);
    pageInputModal = viewChild<TemplateRef<any>>('pageInputModal');

    // ✨ Internal state as signals
    pageNumber = signal<number | null>(null);
    currentSelectedDm = signal<DMDocumentDTO | null>(null);
    linkingDmTemplate = signal<boolean>(false);

    dmDocumentFindForm = new LazyLoadedChildHelper<DmDocumentFindFormComponent>();
    userData: any;
    modalRef: BsModalRef;
    restoreTabIndex: Function;

    constructor(angularDataService: AngularDataService, private attachmentService: TipAttachmentBarService, private bsModalService: BsModalService) {
        this.userData = angularDataService.getUser().getUserData()

        // Connect viewChild signal to LazyLoadedChildHelper
        effect(() => {
            const element = this.dmDocumentFindFormElement();
            this.dmDocumentFindForm.componentSetter(element);
        });
    }
    ngOnDestroy(): void {
        if (this.restoreTabIndex) {
            this.restoreTabIndex();
        }
    }

    open(linkingDmTemplate: boolean) {
        this.linkingDmTemplate.set(linkingDmTemplate);
        this.dmDocumentFindForm.loadComponent()
            .then(element => {
                this.pageNumber.set(1);
                this.currentSelectedDm.set(null);
                element.showFindForm(this.linkingDmTemplate(), false, this.linkingDmTemplate());
            });
    }

    actuallySelectDmDocument() {
        const currentSettings = this.settings();
        const currentSelectedDm = this.currentSelectedDm();
        const currentPageNumber = this.pageNumber();
        const currentLinkingDmTemplate = this.linkingDmTemplate();
        let params: ApplyDMTemplateRequestDTO = {
            "businessUnit": currentSettings.businessUnit,
            "dmsnBusinessUnit": currentSelectedDm.businessUnit,
            "loginId": this.userData.loginId,
            "moduleType": currentSettings.moduleType,
            "dmsn": currentSelectedDm.dmsn,
            "docRev": (currentSettings.excludeDocRev ? null : currentSelectedDm.docRev),
            "filename": currentSelectedDm.filename,
            "attachmentGrp": currentSettings.attachmentGrp,
            "reuseAttachGrp": currentSettings.reuseAttachGrp ? currentSettings.reuseAttachGrp : false,
            "page": currentPageNumber,
            "storeFile": currentLinkingDmTemplate && !currentSettings.useDmTemplate ? "T" : "F"
        };
        this.attachmentService.doProprietaryCheck(currentSettings, this.lang())
            .then(proprietary => {
                params.proprietary = proprietary;
                this.applyDm(params);
            })
    }

    selectDmDocumentFind(rows: DMDocumentDTO[]) {
        // TODO: Fix hlog usage - $log.info('selectDmDocumentFind', rows);
        const row = rows[0];
        if (row) {
            this.currentSelectedDm.set(row);
            row.filename = row.releasedFileName ? row.releasedFileName : row.filename;
            let filenameSplit = row.filename.split(".");
            let fileExtension = filenameSplit[filenameSplit.length - 1].toLowerCase();
            const currentSettings = this.settings();
            if (fileExtension == 'pdf' && currentSettings.requirePagesForPdfFiles) {
                this.getPage();
            } else {
                this.actuallySelectDmDocument();
            }
        }
    }

    closePageInput() {
        if (this.modalRef) {
            this.modalRef.hide();
        }
    }

    getPage() {
        this.restoreTabIndex = removeNegativeTabIndexFromExistingModals();
        const pageInputModalTemplate = this.pageInputModal();
        this.modalRef = this.bsModalService.show(pageInputModalTemplate, {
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

    applyDm(params: ApplyDMTemplateRequestDTO) {
        this.closePageInput();
        // TODO: Fix hlog usage - $log.info('applyDm', params);
        this.attachmentService.applyDmTemplate(params).subscribe(data => {
            if (data.attachmentGrp != null && data.attachmentGrp > 0) {
                let extendedAttachment: ExtendedTipAttachment = {
                    ...params,
                    filenameShort: params.filename,
                    index: 0
                }
                extendedAttachment.attachmentGrp = data.attachmentGrp;
                extendedAttachment.storeDoc = "T";
                extendedAttachment.isDmTemplate = this.linkingDmTemplate();
                this.attachmentService.fillExtendedAttachmentWithDmInfo(extendedAttachment, this.currentSelectedDm());
                extendedAttachment.docViewed = "F";
                extendedAttachment.atSn = data.atSn;
                extendedAttachment.atRev = data.atRev;
                this.saveAttachment.emit(extendedAttachment);
            }
        });
    }

}
