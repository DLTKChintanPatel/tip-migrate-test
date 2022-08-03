import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { DmDocumentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dmDocumentFindForm/dmDocumentFindForm.component';
import $log from 'hlog';
import { DMDocumentDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentDTO.model';
import { TipAttachmentSettings } from '../../tip-attachment-bar.component';
import { removeNegativeTabIndexFromExistingModals } from 'src/sm_client/app/utils/htmlComponentUtils';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { TipAttachmentBarService } from '../../tip-attachment-bar.service';
import { ExtendedTipAttachment } from '../../tip-attachment-bar-core.component';
import { ApplyDMTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/applyDMTemplateRequestDTO.model';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { first } from 'rxjs/operators'

@Component({
    selector: 'tip-attachment-bar-dm-insert',
    templateUrl: './tip-attachment-bar-dm-insert.component.html',
    styleUrls: ['./tip-attachment-bar-dm-insert.component.scss']
})
export class TipAttachmentBarDmInsertComponent implements OnInit, OnDestroy {
    @Input() vari: any;
    @Input() settings: TipAttachmentSettings;
    @Output() saveAttachment = new EventEmitter<ExtendedTipAttachment>()
    dmDocumentFindFormLoaded: boolean = false;
    dmDocumentFindForm: DmDocumentFindFormComponent;
    @ViewChild(DmDocumentFindFormComponent) set dmDocumentFindFormInit(element: DmDocumentFindFormComponent) {
        if(element && this.dmDocumentFindFormLoaded) {
            this.dmDocumentFindForm = element;
            this.open(this.linkingDmTemplate);
        }
    }
    @ViewChild('pageInputModal') pageInputModal: TemplateRef<any>;

    pageNumber: number | null;
    currentSelectedDm: DMDocumentDTO | null;
    linkingDmTemplate: boolean;
    userData: any;
    modalRef: BsModalRef;
    restoreTabIndex: Function;

    constructor(dataService: DataService, private attachmentService: TipAttachmentBarService, private bsModalService: BsModalService) {
        this.userData = dataService.getUser().getUserData()
    }
    ngOnDestroy(): void {
        if (this.restoreTabIndex) {
            this.restoreTabIndex();
        }
    }

    ngOnInit(): void {
    }

    open(linkingDmTemplate: boolean) {
        this.linkingDmTemplate = linkingDmTemplate;
        if (this.dmDocumentFindFormLoaded) {
            this.pageNumber = null;
            this.currentSelectedDm = null;
            this.dmDocumentFindForm.showFindForm(this.linkingDmTemplate);
        } else {
            this.dmDocumentFindFormLoaded = true;
        }
    }

    actuallySelectDmDocument() {
        let params: ApplyDMTemplateRequestDTO = {
            "businessUnit": this.settings.businessUnit,
            "dmsnBusinessUnit": this.currentSelectedDm.businessUnit,
            "loginId": this.userData.loginId,
            "moduleType": this.settings.moduleType,
            "dmsn": this.currentSelectedDm.dmsn,
            "docRev": (this.settings.excludeDocRev ? null : this.currentSelectedDm.docRev),
            "filename": this.currentSelectedDm.filename,
            "attachmentGrp": this.settings.attachmentGrp,
            "reuseAttachGrp": this.settings.reuseAttachGrp ? this.settings.reuseAttachGrp : false,
            "dmTemplate": this.linkingDmTemplate,
            "page": this.pageNumber
        };
        this.attachmentService.doProprietaryCheck(this.settings, this.vari)
            .then(proprietary => {
                params.proprietary = proprietary;
                this.applyDm(params);
            })
    }

    selectDmDocumentFind(rows: DMDocumentDTO[]) {
        $log.info('selectDmDocumentFind', rows);
        const row = rows[0];
        if (row) {
            this.currentSelectedDm = row;
            row.filename = row.releasedFileName ? row.releasedFileName : row.filename;
            let filenameSplit = row.filename.split(".");
            let fileExtension = filenameSplit[filenameSplit.length - 1].toLowerCase();
            if (fileExtension == 'pdf' && this.settings.requirePagesForPdfFiles) {
                this.getPage();
            } else {
                this.actuallySelectDmDocument();
            }
        }
    }

    closePageInput() {
        this.modalRef.hide();
    }

    getPage() {
        this.restoreTabIndex = removeNegativeTabIndexFromExistingModals();
        this.modalRef = this.bsModalService.show(this.pageInputModal, {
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
        $log.info('applyDm', params);
        this.attachmentService.applyDmTemplate(params).subscribe(data => {
            if (data.attachmentGrp != null && data.attachmentGrp > 0) {
                let extendedAttachment: ExtendedTipAttachment = {
                    filenameShort: params.filename,
                    index: 0
                }
                extendedAttachment.moduleType = params.moduleType;
                extendedAttachment.filename = params.filename;
                extendedAttachment.attachmentGrp = data.attachmentGrp;
                extendedAttachment.storeFile = "T";
                if (params.dmTemplate) {
                    extendedAttachment.storeDoc = "F";
                    extendedAttachment.isDmTemplate = true;
                } else {
                    extendedAttachment.storeDoc = "T";
                    extendedAttachment.dmsn = params.dmsn;
                    extendedAttachment.dmsnBusinessUnit = params.dmsnBusinessUnit;
                    extendedAttachment.isDmTemplate = false;
                }
                this.attachmentService.fillExtendedAttachmentWithDmInfo(extendedAttachment, this.currentSelectedDm);

                extendedAttachment.businessUnit = params.businessUnit;
                extendedAttachment.docViewed = "F";
                extendedAttachment.page = params.page;
                extendedAttachment.atSn = data.atSn;
                extendedAttachment.atRev = data.atRev;

                this.saveAttachment.emit(extendedAttachment);
            }
        });
    }

}
