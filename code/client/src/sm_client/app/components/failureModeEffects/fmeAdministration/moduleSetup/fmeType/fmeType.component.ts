'use strict';
import lodash from 'lodash';
import $log from 'hlog';
import { FmeTypeDeleteRequestDTO } from './../../../../../common/dataservice/dto/fmeTypeDeleteRequestDTO.model';
import { FmeTypeRequestDTO } from './../../../../../common/dataservice/dto/fmeTypeRequestDTO.model';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CleanUpEvents, StateTransitionInfo } from './../../../../baseComponent.controller';
import { FmeTypeService } from './fmeType.service';
import { TipSharedService } from './../../../../../sharedTools/tipSharedService.service';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { FmeTypeDomain } from './fmeType.domain';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GetNotificationTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getNotificationTemplateRequestDTO.model';
import { FmeTypeSaveOrUpdateRequestDTO } from './../../../../../common/dataservice/dto/fmeTypeSaveOrUpdateRequestDTO.model';
import { FmeTypeCommonController } from './fmeTypeCommon.controller';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GNotificationTemplate } from 'src/sm_client/app/common/dataservice/domain/gNotificationTemplate.model';
import { FmeType } from 'src/sm_client/app/common/dataservice/domain/fmeType.model';

@Component({
    selector: 'fme-type',
    templateUrl: './fmeType.html'
})
export class FmeTypeComponent extends FmeTypeCommonController implements OnInit, OnDestroy {
    isScreenReadOnly: boolean;
    warningYesNoMessage: string;
    hasSavedAttachmentBars: boolean;

    constructor(public domain: FmeTypeDomain,
        public tipSharedService: TipSharedService,
        public fmeTypeService: FmeTypeService) {
        super("fmeType", domain, tipSharedService, fmeTypeService);
    }

    ngOnInit(): void {
        super.onInit();
        this.setScreenReadOnly();
        this.activate();
        this.record = {};
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    canNewDelete () {
        let menuAccess = this.getMenuAccess('FMEfrmFmeType');
        if (menuAccess && menuAccess.accessType != 'N') {
            return menuAccess.accessType == 'E';
        } else {
            return false;
        }
    }

    enablePrevRecord() {
        return this.domain.currentRecordIndex > 0 && this.domain.fmeTypeGridResults.length != 0;
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.fmeTypeGridResults[this.domain.currentRecordIndex]);
    }

    enableNextRecord() {
        return this.domain.currentRecordIndex < this.domain.fmeTypeGridResults.length - 1 && this.domain.fmeTypeGridResults.length != 0;
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.fmeTypeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.fmeTypeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.fmeTypeGridResults.length - 1;
        this.setRecord(this.domain.fmeTypeGridResults[this.domain.currentRecordIndex]);
    }

    createNewFmeType() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        this.domain.currentSelectedRecord = this.getNewFmeType();
        this.tipSharedService.uiRouter.stateService.go('app.fmetype.fmetypeactivation');
    }

    openDeleteConfirmModal() {
        this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage("DELETE_TYPE_WITH_RELATIONS_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord();
            }
        });
    }

    deleteSelectedRecord(override: boolean = false) {
        let params: FmeTypeDeleteRequestDTO = {
            "type":         this.domain.currentSelectedRecord.type,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "override":     override
        };
        this.fmeTypeService.deleteFmeType(params).subscribe(data => {
            if (data.message) {
                if (data.message == 'NON_CLS_NON_VD_FME_RECORDS_BELONG_TO_FME_TYPE') {
                    this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage('NON_CLS_NON_VD_FME_RECORDS_BELONG_TO_FME_TYPE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                        if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.deleteSelectedRecord(true);
                        }
                    });
                } else {
                    this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.fmeTypeGridData.length > 0) {
            let index = this.domain.fmeTypeGridData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            if (index != -1) {
                this.domain.fmeTypeGridData.splice(index, 1);
                index = this.domain.fmeTypeGridOriginalData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.fmeTypeGridOriginalData.splice(index, 1);
                index = this.domain.fmeTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.fmeTypeGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.fmeTypeGridResults.length > 0) {
                    if (this.domain.fmeTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.fmeTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    getLatestFromHistory () {
        let params: FmeTypeRequestDTO = {
            "type":         this.domain.currentSelectedRecord.type,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        return firstValueFrom(this.fmeTypeService.getFmeTypeHistList(params)).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                return null;
            } else {
                let dateModifiedData = data.fmeTypeHistList.map(row => {
                    this.convertDataForUi(row);
                    row.dateModified = dateToFrmtDateDetailed(row.dateModified);
                    return row;
                });
                return dateModifiedData[0];
            }
        });
    }

    useRecordFromHistory () {
        this.getLatestFromHistory().then(data => {
            if (data) {
                lodash.merge(this.domain.currentSelectedRecord, data);     
                this.domain.newRecord = false;
                this.domain.isCommentsUpdated = false;
                this.saveChanges(true);
            }
        });
    }

    reuseNameFromHistory () {
        this.getLatestFromHistory().then(data => {
            if (data) {
                this.domain.currentSelectedRecord.typeRev = data.typeRev;
                this.domain.newRecord = false;
                this.domain.isCommentsUpdated = false;
                this.saveChanges(true);
            }
        });
    }

    saveAllChanges() {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveChanges());
        }
    }

    saveChanges(forceAdd: boolean = false) {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.convertDataForServer(this.domain.currentSelectedRecord);
            let params: FmeTypeSaveOrUpdateRequestDTO = {
                "fmeType":           this.domain.currentSelectedRecord as FmeType,
                "isNew":             this.domain.newRecord,
                "isCommentsUpdated": this.domain.isCommentsUpdated,
                "comments":          this.domain.comments
            };
            if (!isNullOrEmpty(params.fmeType.type)) {
                this.fmeTypeService.saveOrUpdateFmeType(params).subscribe(data => {
                    if (data.message) {
                        if (data.message == 'FME_TYPE_ALREADY_EXISTS_IN_HISTORY') {
                            this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage('FME_TYPE_ALREADY_EXISTS_IN_HISTORY'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.useRecordFromHistory();
                                } else {
                                    this.reuseNameFromHistory();
                                }
                            });
                        } else {
                            this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        this.record = lodash.cloneDeep(data.fmeType);
                        // data.fmeType.dateModified = dateToFrmtDateDetailed(data.fmeType.dateModified);
                        this.record.dateModified = dateToFrmtDateDetailed(data.fmeType.dateModified);
                        // this.domain.currentSelectedRecordOriginalData = data.fmeType;
                        this.domain.currentSelectedRecordOriginalData = this.record;
                        this.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                        this.updateFmeTypeGridData(forceAdd);
                        this.domain.clearFlags();
                        this.setScreenReadOnly();
                        this.domain.dispatchEvent("FME_TYPE_RECORD_CHANGED", true);
                    }
                });
            } else {
                this.tipSharedService.messageDialogBoxAngularService.show("ENTER_FME_TYPE", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    updateFmeTypeGridData(forceAdd: boolean = false) {
        if (this.domain.currentSelectedRecordOriginalData.typeRev > 1 && !forceAdd) {
            if (this.domain.fmeTypeGridOriginalData && this.domain.fmeTypeGridOriginalData.length > 0) {
                let rowIndex = this.domain.fmeTypeGridOriginalData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.fmeTypeGridOriginalData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
            if (this.domain.fmeTypeGridData && this.domain.fmeTypeGridData.length > 0) {
                let rowIndex = this.domain.fmeTypeGridData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.fmeTypeGridData[rowIndex] = this.domain.currentSelectedRecord;
                    this.domain.createMapSource();
                }
            }
            if (this.domain.fmeTypeGridResults && this.domain.fmeTypeGridResults.length > 0) {
                let rowIndex = this.domain.fmeTypeGridResults.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.fmeTypeGridResults[rowIndex] = this.domain.currentSelectedRecord;
                }
            }
        } else {
            this.domain.fmeTypeGridOriginalData.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.fmeTypeGridData.push(this.domain.currentSelectedRecord);
            this.domain.fmeTypeGridResults.push(this.domain.currentSelectedRecord);
            this.domain.createMapSource();
        }
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            lodash.merge(this.domain.currentSelectedRecord, lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData));
            this.domain.clearFlags();
            this.domain.localizationService.cancelChanges();
            this.setScreenReadOnly();
            this.domain.dispatchEvent("CANCEL_FME_TYPE_CHANGES");
        });
    }

    toggleHistory() {
        if (!this.domain.showHistory) {
            if (this.domain.currentSelectedRecord) {
                let params: FmeTypeRequestDTO = {
                    "type":         this.domain.currentSelectedRecord.type,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.fmeTypeService.getFmeTypeHistList(params).subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = this.domain.currentSelectedRecord;
                        this.domain.savedFmeTypeGridOriginalData = this.domain.fmeTypeGridOriginalData;
                        this.domain.savedFmeTypeGridData = this.domain.fmeTypeGridData;
                        this.domain.savedFmeTypeGridResults = this.domain.fmeTypeGridResults;
                        let dateModifiedData = data.fmeTypeHistList.map(row => {
                            this.convertDataForUi(row);
                            row.dateModified = dateToFrmtDateDetailed(row.dateModified);
                            return row;
                        });
                        this.domain.fmeTypeGridOriginalData = dateModifiedData;
                        this.domain.fmeTypeGridData = lodash.cloneDeep(dateModifiedData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.fmeTypeGridData[0];
                        this.domain.fmeTypeGridResults = lodash.cloneDeep(this.domain.fmeTypeGridData);
                        this.domain.createMapSource();
                        this.setScreenReadOnly();
                        this.domain.dispatchEvent('FME_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.fmeTypeGridOriginalData = this.domain.savedFmeTypeGridOriginalData;
            this.domain.fmeTypeGridData = this.domain.savedFmeTypeGridData;
            this.domain.fmeTypeGridResults = this.domain.savedFmeTypeGridResults;
            this.domain.createMapSource();
            this.setScreenReadOnly();
            this.domain.dispatchEvent('FME_SHOW_HISTORY_CHANGED');
        }
    }

    getNewFmeType() {
        return {
            "type":                      "",
            "typeRev":                   0,
            "typeDesc":                  null,
            "typeOrder":                 null,
            "autoAssignAuthorWa":        false,
            "autoAssignAuthorWcl":       false,
            // "approveAssignmnt":          null,
            // "waitClsAssignmnt":          null,
            "alwVdFromNew":              true,
            "alwVdFromWp":               true,
            "alwVdFromWa":               true,
            "alwVdFromWcl":              true,
            "alwVdFromCls":              true,
            "restrictTaskCompletion":    false,
            "editTaskPlanDateComplete":  false,
            "activateParallelEmails":    false,
            "restrictCls":               false,
            "alwRvrsFromCls":            false,
            "rvrsCmntPrmpt":             false,
            "forceReverseComment":       false,
            "reasCmntPrmpt":             false,
            "forceReassignComment":      false,
            "resetEscIfReassign":        true,
            "limitReassignToAuthor":     false,
            "sendEmailReassigned":       true,
            "notifiTempltReassigned":    'Default FME Reassignment Template',
            "notifiTempltWarnUser":      'Default FME Warn User Template',
            "notifiTempltEscalation":    'Default FME Escalation Template',
            "notifiTempltTaskCompleted": 'Default FME Task Plan Template',
            "escNotifyNew":              null,
            "escOverdueNew":             null,
            "escNotifyWp":               null,
            "escOverdueWp":              null,
            "escNotifyWa":               null,
            "escOverdueWa":              null,
            "escNotifyWcl":              null,
            "escOverdueWcl":             null,
            "reqTaskActionDueDate":      'F',
            "sendTaskEmailAssigned":     'T',
            "sendTaskEmailPrior":        'T',
            "commentsMtsn":              0,
            "attachmentGrp":             0,
            "forceFmeSummary":           false,
            "lockSupplierFld":           false,
            "lockPnFld":                 false,
            "lockContractFld":           false,
            "lockProjectFld":            false,
            "lockPoFld":                 false,
            "lockPlannerFld":            false,
            "lockProgramFld":            false,
            "lockCustomerNumber":        false,
            "lockPoLineFld":             false,
            "lockSiteCode":              false,
            "lockBuyerFld":              false,
            "poNumberValidate":          'O',
            "snValidate":                'O',
            "pnValidate":                'O',
            "contractValidate":          'O',
            "projectValidate":           'O',
            "customerNumberValidate":    'O',
            "programValidate":           'O',
            "ownerValidate":             'O',
            "businessUnit":              this.userData.businessUnit,
            "useEmailForFme":            'T',
            "riskPriorityMedThres":      null,
            "riskPriorityHighThres":     null,
            "riskPriorityExtrThres":     null,
            "riskPriorityLowColor":      '#00ff00',
            "riskPriorityMedColor":      '#ffff00',
            "riskPriorityHighColor":     '#ff7f7f',
            "riskPriorityExtrColor":     '#ff0000',
            "riskPriorityLowCaReq":      'F',
            "riskPriorityMedCaReq":      'F',
            "riskPriorityHighCaReq":     'T',
            "riskPriorityExtrCaReq":     'T',
            "limitTaskPlanComplete":     'N',
            "specifiedRpn":              0,
            "reqAllLinkedCaCls":         'F',
            "alwTaskPlanCompleteWoCa":   'N',
            "reqClsCaForTaskPlanComp":   'N',
            "transferTextForCa":         'T',
            "useFmeTypeToCaTypeRel":     'F',
            "detectionControlVal":       'O',
            "preventionControlVal":      'O',
            "failureModeVal":            'O',
            "usingCaTrace":              'F'
        };
    }

    checkShouldPreventStateChange(transitionInfo?: StateTransitionInfo) {
        let shouldPreventStateChange = false;
        let goingToState = transitionInfo.goingToState;
        let relationTabList = [ 'fmeTypeRelApprovalGroup', 'fmeTypeRelProcessReport', 'fmeTypeRelTaskPlanTemplate' ];
        let fmeTypeTabListWithoutListAndUiConfigTab = [ 'fmeTypeActivation', 'fmeTypeComments', 'fmeEscalation', 'fmeTypeVoidRevisionReassignment' ];
        let allowedState = [ 'app.fmetype.fmetypeactivation', 'app.fmetype.fmetypenotifications.fmetypeescalation', 'app.fmetype.fmetypevoidrevisionreassignment', 'app.fmetype.fmetypecomments' ];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (fmeTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        } else if (this.isLanguageEdited() && (!goingToState.startsWith('app.fmetype.fmetypeuiconfig') && !allowedState.includes(goingToState))) {
            shouldPreventStateChange = true;
        }
        return shouldPreventStateChange;
    }

    cleanup (eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange": 
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo);
                if (shouldPreventStateChange) {
                    if (!this.domain.saveDataWarningModalActive) {
                        this.domain.saveDataWarningModalActive = true;
                        this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                    doLogout = false; 
                } else if (this.tipSharedService.uiRouter.globals.current.name.includes('fmetypecomments')) {          //TODO: it was: this.$state.current.name.includes('fmetypecomments')
                    if (!this.hasSavedAttachmentBars) {
                        let goingToState = transitionInfo.goingToState;
                        let goingToStateParams = transitionInfo.goingToStateParams;
                        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.tipSharedService.uiRouter.stateService.go(goingToState, goingToStateParams);
                        });
                    }
                }
                if (!transitionInfo.goingToState.includes("app.fmetype")) {
                    this.domain.fmeTypeGridData = [];
                }
                // doLogout = false; 
                break;
        }
        return doLogout;
    }
}