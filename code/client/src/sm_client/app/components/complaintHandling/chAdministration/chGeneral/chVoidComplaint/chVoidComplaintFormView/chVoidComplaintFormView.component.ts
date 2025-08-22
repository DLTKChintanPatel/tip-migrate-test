// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ChVoidComplaintFormViewService } from './chVoidComplaintFormView.service';
import { ChVoidComplaintDomain } from '../chVoidComplaint.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipAttachmentSettings, TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { VoidChIdentificationStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/voidChIdentificationStatusRequestDTO.model';
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'ch-void-complaint-form-view',
    templateUrl: './chVoidComplaintFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule,
        TipDateFieldModule
    ],
    
})
export class ChVoidComplaintFormView extends BaseComponentController implements OnInit, OnDestroy {
    chVoidComplaintFormViewService: ChVoidComplaintFormViewService;
    angularDataService: AngularDataService;
    domain: ChVoidComplaintDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newChVoidComplaintRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    partNumberMRUValues: string[];
    commentsAttachSettings?: TipAttachmentSettings;
    chDateAware?: string;
    dateOfIncident?: string;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("attachmentsComponent") attachmentBarComponent: TipAttachmentBarComponent;

    constructor(chVoidComplaintFormViewService: ChVoidComplaintFormViewService, angularDataService: AngularDataService,
        chVoidComplaintDomain: ChVoidComplaintDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("chVoidComplaintFormView", angularDataService, navigationService, chVoidComplaintDomain, tipSharedService);

        this.chVoidComplaintFormViewService = chVoidComplaintFormViewService;
        this.domain = chVoidComplaintDomain;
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

    clickVoidComplaint() {
        this.warningMessage = this.getVariMessage("WARNING_ONCE_YOU_VOID_A_CH_NUMBER_YOU_CANNOT_UNDO_THE_VOID_ARE_YOU_SURE_YOU_WANT_TO_VOID_THIS_RECORD");
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.getVoidAttachmentSetting();
                showModal('#voidCommentModal');
            }
        });
    }

    disableVoid() {
        return this.domain.isViewOnly() || this.domain.currentSelectedRecord == undefined || this.objectIsEmpty(this.domain.currentSelectedRecord);
    }

    voidComplaint() {
        let params : VoidChIdentificationStatusRequestDTO = {
            chsn:          this.domain.currentSelectedRecord.chsn,
            commentText:   this.domain.currentSelectedRecord.voidComment,
            attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp,
            businessUnit:  this.userData.businessUnit
        };
        this.chVoidComplaintFormViewService.chVoidChIdentificationStatus(params).subscribe(data => {
            if (data.message) {
                let message = this.getVariMessage(data.message);
                message = message.replace('%1%', this.domain.currentSelectedRecord.chStatus);
                this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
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

    getVoidAttachmentSetting() {
        this.commentsAttachSettings = {
            isViewOnly:          false,
            moduleType:          "CH",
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

    commentsAttachmentSaveEvent(grp) {
        this.domain.currentSelectedRecord.attachmentGrp = grp;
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
        this.updateDatesForDisplay();
    }

    updateDatesForDisplay() : void {
        this.chDateAware = dateToFrmtDateYyyyMmDd(this.record.chDateAware);
        this.dateOfIncident = dateToFrmtDateYyyyMmDd(this.record.dateOfIncident);
    }

    updateDmWhereUsedList(): void {
        this.attachmentBarComponent.settings.prevAttachGrp = this.attachmentBarComponent.settings.attachmentGrp;
        this.attachmentBarComponent.settings.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.attachmentBarComponent]);
    }
}
