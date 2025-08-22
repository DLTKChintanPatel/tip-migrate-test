// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DmVoidDocumentFormViewService } from './dmVoidDocumentFormView.service';
import { DmVoidDocumentDomain } from '../dmVoidDocument.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { DmDocument } from 'src/sm_client/app/common/dataservice/domain/dmDocument.model';
import { TipAttachmentSettings, TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'dm-void-document-form-view',
    templateUrl: './dmVoidDocumentFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class DmVoidDocumentFormView extends BaseComponentController implements OnInit, OnDestroy {
    dmVoidDocumentFormViewService: DmVoidDocumentFormViewService;
    angularDataService: AngularDataService;
    domain: DmVoidDocumentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newDmVoidDocumentRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    commentText?: string;
    commentsAttachSettings?: TipAttachmentSettings;
    attachmentGrp?: number;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrillDownComponent: TipInfoDrilldownComponent;
    @ViewChild("attachmentsComponent") attachmentBarComponent: TipAttachmentBarComponent;

    constructor(dmVoidDocumentFormViewService: DmVoidDocumentFormViewService, angularDataService: AngularDataService,
        dmVoidDocumentDomain: DmVoidDocumentDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("dmVoidDocumentFormView", angularDataService, navigationService, dmVoidDocumentDomain, tipSharedService);

        this.dmVoidDocumentFormViewService = dmVoidDocumentFormViewService;
        this.domain = dmVoidDocumentDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    voidAllowed() {
        let type : DmDocument = {};
        this.domain.dmTypeCodeList.forEach(row => {
            if(this.record.dmTypeCode == row.dmTypeCode) {
                type = row;
            }
        });
        let isValid = true;
        if (this.record.dmStatus == 'WE' && type.alwVdFromWe != 'T') {
            isValid = false;
        } else if (this.record.dmStatus == 'WA' && type.alwVdFromApp != 'T') {
            isValid = false;
        } else if (this.record.dmStatus == 'WR' && type.alwVdFromWrel != 'T') {
            isValid = false;
        } else if (this.record.dmStatus == 'REL' && type.alwVdFromRel != 'T') {
            isValid = false;
        }
        if(!isValid) {
            this.warningMessage = this.getVariMessage('THIS_DM_TYPE_DOES_NOT_ALLOW_YOU_TO_VOID_A_DM_WHEN_THE_STATUS');
            this.warningMessage = this.warningMessage.replace('%1%', this.record.dmStatus);
            showModal('#dmVoidDocumentWarningModal');
        }
        return isValid;
    }

    voidCommentCancel() {
        TipAttachmentBarComponent.cancelAttachmentBars([this.attachmentBarComponent])
            .then(() => {
                hideModal('#voidCommentModal');
                this.commentText = undefined;
                this.doVoid();
            })
    }

    voidCommentOK() {
        TipAttachmentBarComponent.saveAttachmentBars([this.attachmentBarComponent])
            .then(() => {
                hideModal('#voidCommentModal');
                if (this.commentText == "") {
                    this.commentText = undefined;
                }
                this.doVoid();
            })
    }
    
    clickWarningNo() {
        hideModal('#warningVoidYesNo');
    }

    clickWarningYes() {
        hideModal('#warningVoidYesNo');
        this.getVoidAttachmentSetting();
        showModal('#voidCommentModal');
    }

    lookupAuthor() {
        this.infoDrillDownComponent.viewInfoDrilldown(this.record.docAuthor, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    lookupOwner() {
        this.infoDrillDownComponent.viewInfoDrilldown(this.record.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    confirmVoid() {
        if (this.voidAllowed()) {
            this.warningMessage = this.vari[0].WARNING_VOID_DOCUMENT;
            showModal('#warningVoidYesNo');
        }
    }

    doVoid() {
        let params: any = {
            dmDocument: {
                ...this.record
            },
            businessUnit:  this.userData.businessUnit,
            commentText:   this.commentText,
            attachmentGrp: this.attachmentGrp
        };
        this.angularDataService.voidDocument(params).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace('%1%', this.record.dmStatus);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDmWhereUsedList();
                    this.removeCurrentRecord();
                    if (this.domain.currentRecordIndex > -1) {
                        this.codeMaintenanceFormViewComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    } else {
                        this.codeMaintenanceFormViewComponent.navToTab(CODE_MAINTENANCE_TABS.QUERY);
                    }
                }
            });
    }

    removeCurrentRecord() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index >= 0) {
            this.domain.originalGridData.splice(index, 1);
        }
        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
        if ( this.domain.originalGridData.length > 0 ) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else {
            this.domain.currentRecordIndex = -1;
            this.domain.currentSelectedRecord = {};
            this.record = {};
        }
    }

    attachmentsSaveEvent(grp) : void {
        this.attachmentGrp = grp;
    }

    getVoidAttachmentSetting() {
        this.commentsAttachSettings = {
            isViewOnly:          false,
            moduleType:          "DM",
            canInsertAttachment: false,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  false,
            businessUnit:        "",
            attachmentGrp:       0,
            viewingDoc:          false
        };
        this.setupAttachBars(this.commentsAttachSettings);
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.getVoidAttachmentSetting();
    }

    updateDmWhereUsedList(): void {
        this.attachmentBarComponent.settings.prevAttachGrp = this.attachmentBarComponent.settings.attachmentGrp;
        this.attachmentBarComponent.settings.attachmentGrp = this.attachmentGrp;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.attachmentBarComponent]);
    }
}
