import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { ApprovalGroupDomain } from "./approvalGroup.domain";
import { ApprovalGroupService } from "./approvalGroup.service";
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { ApprGroupsRequestDTO } from "src/sm_client/app/common/dataservice/dto/apprGroupsRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GApprGroups } from "src/sm_client/app/common/dataservice/domain/gApprGroup.model";

export class ApprovalGroupCommonController extends BaseComponentController {

    constructor(name: string,public approvalGroupService: ApprovalGroupService,public domain: ApprovalGroupDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService);
        this.initiate();
    }

   initiate() {

    this.userData = this.angularDataService.getUser().getUserData();
    this.vari = this.angularDataService.returnLanguage();

    super.activate();

    this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
        this.vari = this.angularDataService.returnLanguage();
    });
   }

   getLoginIdRelationByModule( allRelations, module ) {
    let relationForModule = allRelations.filter( relation => {
        return relation.appliesToModule == module;
    });
    return relationForModule;
}

    saveRecord(record: ApprGroupsRequestDTO) {
        let idx = this.domain.approvalGroupGridData.findIndex( (elem) => {
            return (elem.approvalGroup == record.approvalGroup && elem.businessUnit == record.businessUnit);
        });
        let done = false;
        let params: ApprGroupsRequestDTO = lodash.cloneDeep(record);
        params.isCreating = this.domain.isNew;
        return firstValueFrom(this.approvalGroupService.updateApprovalGroup(params)).then( data => {
            // TODO: Fix hlog usage - $log.info("updateApprovalGroup:", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                //DUPLICATE_RECORD_IN_OTHER_BU
                warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_GROUP);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                done = data.success;
                if (done) {
                    if (idx < 0) {
                        let newrec = lodash.cloneDeep(record);
                        this.domain.approvalGroupGridData.push(newrec);
                        this.domain.currentSelectedRecord = newrec;
                        this.domain.currentRecordIndex = this.domain.approvalGroupGridData.length - 1;
                    } else {
                        this.domain.currentSelectedRecord = lodash.cloneDeep(record);
                        this.domain.currentRecordIndex = idx;
                    }
                    return Promise.resolve();
                } else {
                    // should never get here
                    let warningMessage = this.vari[0].UPDATE_FAILED;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return Promise.reject();
                }
            }
        });
 
    }

    updateRecord(record: GApprGroups, newStatus: string) {
        let idx = this.domain.approvalGroupGridData.findIndex( (elem) => {
            return (elem.approvalGroup == record.approvalGroup && elem.businessUnit == record.businessUnit);
        });
        let done = false;
        let params = lodash.cloneDeep(record);
        params.rstatus = newStatus;
        params.isReactivating = newStatus == "A";
        this.approvalGroupService.updateApprovalGroup(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("updateApprovalGroup:", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                //DUPLICATE_RECORD_IN_OTHER_BU
                warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_GROUP);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                done = data.success;
                if (!done) {
                    // should never get here
                    let warningMessage = this.vari[0].UPDATE_FAILED;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if ( done && idx >= 0 ) {
                    this.domain.approvalGroupGridData.splice(idx, 1);
                    if (this.domain.approvalGroupGridData.length > 0) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.approvalGroupGridData[0];
                    } else {
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = {};
                    }
                    this.tipSharedService.navigationService.goToState( 'app.approvalgroup.approvalgrouplist', {}, { "reload": 'app.approvalgroup.approvalgrouplist' } );
                }
            }
        });
    }

    dataModified() {
        this.domain.saveDataDisable = false;
        this.domain.recordEdited = true;
    }

    // save data
    saveData() {
        this.domain.dispatchEvent('SAVE_DATA');
    }

    cancelData() {
        this.domain.dispatchEvent('CANCEL_DATA');
    }

    createRecord() {
        // TODO: Fix hlog usage - $log.info("createRecord");
        this.domain.isNew = true;
        if (this.tipSharedService.stateInfoService.getCurrentState() != 'app.approvalgroup.approvalgroupformview') {
            this.tipSharedService.navigationService.goToState('app.approvalgroup.approvalgroupformview', { "redirectToState": 'new' }, { "reload": 'app.approvalgroup.approvalgroupformview' });
        } else {
            this.domain.dispatchEvent('CREATE_RECORD');
        }
    }

    deleteRecord() {
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('THE_DELETION_OF_APPROVAL_GROUP_SHALL_REMOVE_WO_CALLBOARD_RECORDS'), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "I");
                }
            });
    }

    reactivate() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_GROUP);
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "A");
                    this.domain.dispatchEvent('REACTIVATE_RECORD');
                }
            });
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    checkFieldOnEditorPreparation(key: string) {
        let arr = ["useAsPrimary", "useAsEscalation", "appliesToApprovals", "appliesToDashboard"];
        return arr.findIndex(val => val === key) >= 0;
    }
}
