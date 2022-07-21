// LINT_TAG 92A972EA90054F9746B956A6C331AF2028CC21ED48E7EB3E8D634AC576096310
'use strict';

import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../attachmentBar/attachmentBar';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApqTypeService } from './apqType.service';
import { ApqTypeDomain } from './apqType.domain';
import ApqTypeCommonController from './apqTypeCommonController';
import { dateToFrmtDateDetailedWithoutAmPm, dateToFrmtDateDetailed, frmtDateToDate } from '../../../../../utils/dateUtils';
@Component({
	selector: 'apq-type',
    templateUrl: './apqType.html'
  })
export class ApqType extends ApqTypeCommonController implements OnInit, OnDestroy {
    apqTypeService: ApqTypeService;
    apqTypeDomain: ApqTypeDomain;
    uiRouter: UIRouter;
    angularDataService: AngularDataService;
    stateInfoService: StateInfoService;
    messageDialogBoxService: MessageDialogBoxService;
    useHistory: boolean | null;
    domain: ApqTypeDomain;
    dataService: DataService;
    hasSavedAttachmentBars: boolean;

    constructor(apqTypeService: ApqTypeService, apqTypeDomain: ApqTypeDomain, 
            uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("ApqType", apqTypeService, apqTypeDomain, uiRouter, tipSharedService);
        this.domain = apqTypeDomain;
        this.dataService = tipSharedService.dataService;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.apqTypeService = apqTypeService;
        this.stateInfoService = tipSharedService.stateInfoService;
        
        // $scope.$on('tip:logout', (event) => {
        //     this.removeOrAddListeners(false);
        //     let doLogout = this.cleanup("tip:logout");
        //     if (angular.isUndefined(doLogout)) {
        //         doLogout = true;
        //     }
        //     if (doLogout) {
        //         this.logout(true);
        //     } else {
        //         this.springlogout();
        //     }
        // });
    }

    ngOnInit(): void {
        super.onInit();
        this.useHistory = null;
        this.domain.allAttachmentBarSettings = [];
        this.hasSavedAttachmentBars = false;
        this.setScreenReadOnly();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    enablePrevRecord() {
        return this.domain.currentRecordIndex == 0 || this.domain.apqTypeGridResults.length == 0;
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.apqTypeGridResults[this.domain.currentRecordIndex]);
    }

    enableNextRecord() {
        return this.domain.currentRecordIndex == this.domain.apqTypeGridResults.length - 1 || this.domain.apqTypeGridResults.length == 0;
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.apqTypeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.apqTypeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.apqTypeGridResults.length - 1;
        this.setRecord(this.domain.apqTypeGridResults[this.domain.currentRecordIndex]);
    }

    createNewApqType() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        this.domain.currentSelectedRecord = this.getNewApqType();
        this.uiRouter.stateService.go('app.apqtype.apqtypeactivation');
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord();
            }
        });
    }

    deleteSelectedRecord() {
        let params = {
            "type":         this.domain.currentSelectedRecord.type,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.apqTypeService.deleteApqType(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.apqTypeGridData.length > 0) {
            let index = this.domain.apqTypeGridData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            if (index != -1) {
                this.domain.apqTypeGridData.splice(index, 1);
                index = this.domain.apqTypeGridOriginalData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.apqTypeGridOriginalData.splice(index, 1);
                index = this.domain.apqTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.apqTypeGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.apqTypeGridResults.length > 0) {
                    if (this.domain.apqTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.apqTypeGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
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

    saveChanges() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.convertDataForServer(this.domain.currentSelectedRecord);
            this.domain.currentSelectedRecord.nextRunDate = dateToFrmtDateDetailedWithoutAmPm(this.domain.currentSelectedRecord.nextRunDate, false);
            let params = {
                "apqType":           this.domain.currentSelectedRecord,
                "isNew":             this.domain.newRecord,
                "isCommentsUpdated": this.domain.isCommentsUpdated,
                "comments":          this.domain.comments,
                "useHistory":        this.useHistory
            };
            if (this.validateApqType(params)) {
                this.apqTypeService.saveOrUpdateApqType(params).subscribe(data => {
                    if (data.message == "DUPLICATE_APQ_TYPE_USE_HISTORY") {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.useHistory = true;
                                } else {
                                    this.useHistory = false;
                                }
                                this.saveChanges();
                            });
                    } else if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.useHistory = null;
                        this.domain.currentSelectedRecordOriginalData = data.apqType;
                        this.prepareDataForUi(this.domain.currentSelectedRecordOriginalData);
                        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                        this.updateApqTypeGridData();
                        this.domain.clearFlags();
                        this.domain.dispatchEvent('APQ_TYPE_RECORD_CHANGED', true);
                    }
                });
            }
        });
    }

    updateApqTypeGridData() {
        if (!this.domain.newRecord) {
            if (this.domain.apqTypeGridOriginalData && this.domain.apqTypeGridOriginalData.length > 0) {
                let rowIndex = this.domain.apqTypeGridOriginalData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.apqTypeGridOriginalData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
            if (this.domain.apqTypeGridData && this.domain.apqTypeGridData.length > 0) {
                let rowIndex = this.domain.apqTypeGridData.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.apqTypeGridData[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                    this.domain.createMapSource();
                }
            }
            if (this.domain.apqTypeGridResults && this.domain.apqTypeGridResults.length > 0) {
                let rowIndex = this.domain.apqTypeGridResults.findIndex(item => item.type == this.domain.currentSelectedRecordOriginalData.type);
                if (rowIndex != -1) {
                    this.domain.apqTypeGridResults[rowIndex] = this.domain.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.domain.apqTypeGridOriginalData.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.apqTypeGridData.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.apqTypeGridResults.push(this.domain.currentSelectedRecordOriginalData);
            this.domain.createMapSource();
        }
    }

    convertDataForUi(item) {
        this.domain.dataToConvert.forEach(x => item[x] = item[x] == "T");
    }

    convertDataForServer(item) {
        this.domain.dataToConvert.forEach(x => item[x] = (item[x] == 'T' || item[x] == true) ? "T" : "F");
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
            this.domain.clearFlags();
            this.domain.localizationService.cancelChanges();
            this.domain.dispatchEvent('CANCEL_APQ_TYPE_CHANGES');
        });
    }

    toggleHistory() {
        if (!this.domain.showHistory) {
            if (this.domain.currentSelectedRecord) {
                let params = {
                    "type":         this.domain.currentSelectedRecord.type,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.apqTypeService.getApqTypeHistList(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = this.domain.currentSelectedRecord;
                        this.domain.savedApqTypeGridOriginalData = this.domain.apqTypeGridOriginalData;
                        this.domain.savedApqTypeGridData = this.domain.apqTypeGridData;
                        this.domain.savedApqTypeGridResults = this.domain.apqTypeGridResults;
                        this.domain.savedIsScreenReadOnly = this.domain.isScreenReadOnly;
                        let dateModifiedData = data.apqTypeHistList.map(row => {
                            this.prepareDataForUi(row);
                            return row;
                        });
                        this.domain.apqTypeGridOriginalData = dateModifiedData;
                        this.domain.apqTypeGridData = lodash.cloneDeep(dateModifiedData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.apqTypeGridData[0];
                        this.domain.apqTypeGridResults = lodash.cloneDeep(this.domain.apqTypeGridData);
                        this.domain.isScreenReadOnly = true;
                        this.domain.dispatchEvent('APQ_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.apqTypeGridOriginalData = this.domain.savedApqTypeGridOriginalData;
            this.domain.apqTypeGridData = this.domain.savedApqTypeGridData;
            this.domain.apqTypeGridResults = this.domain.savedApqTypeGridResults;
            this.domain.isScreenReadOnly = this.domain.savedIsScreenReadOnly;
            this.domain.dispatchEvent('APQ_SHOW_HISTORY_CHANGED');
        }
    }

    getNewApqType() {
        return {
            "type":                      "",
            "typeRev":                   0,
            "typeDesc":                  null,
            "typeOrder":                 null,
            "autoAssignAuthorWa":        'F',
            "autoAssignAuthorWcl":       'F',
            "approveAssignmnt":          null,
            "waitClsAssignmnt":          null,
            "alwVdFromNew":              'T',
            "alwVdFromWp":               'T',
            "alwVdFromWa":               'T',
            "alwVdFromWcl":              'T',
            "alwVdFromCls":              'T',
            "restrictTaskCompletion":    'F',
            "editTaskPlanDateComplete":  'F',
            "activateParallelEmails":    'F',
            "restrictCls":               'F',
            "alwRvrsFromCls":            'F',
            "rvrsCmntPrmpt":             'F',
            "forceReverseComment":       'F',
            "reasCmntPrmpt":             'F',
            "forceReassignComment":      'F',
            "resetEscIfReassign":        'T',
            "limitReassignToAuthor":     'F',
            "sendEmailReassigned":       'T',
            "notifiTempltReassigned":    'Default Reassignment Template',
            "notifiTempltWarnUser":      'Default Warn User Template',
            "notifiTempltEscalation":    'Default Escalation Template',
            "notifiTempltTaskCompleted": 'Default Task Plan Template',
            "escNotifyNew":              null,
            "escOverdueNew":             null,
            "escNotifyWp":               null,
            "escOverdueWp":              null,
            "escNotifyWa":               null,
            "escOverdueWa":              null,
            "escNotifyWcl":              null,
            "escOverdueWcl":             null,
            "reqTaskActionDueDate":      'T',
            "sendTaskEmailAssigned":     'T',
            "sendTaskEmailPrior":        'T',
            "commentsMtsn":              0,
            "attachmentGrp":             0,
            "forceApqSummary":           'F',
            "lockSupplierFld":           'F',
            "lockPnFld":                 'F',
            "lockContractFld":           'F',
            "lockProjectFld":            'F',
            "lockPoFld":                 'F',
            "lockPlannerFld":            'F',
            "lockProgramFld":            'F',
            "lockCustomerNumber":        'F',
            "lockPoLineFld":             'F',
            "lockSiteCode":              'F',
            "lockBuyerFld":              'F',
            "poNumberValidate":          'O',
            "snValidate":                'O',
            "pnValidate":                'O',
            "contractValidate":          'O',
            "projectValidate":           'O',
            "customerNumberValidate":    'O',
            "programValidate":           'O',
            "ownerValidate":             'O',
            "businessUnit":              this.userData.businessUnit,
            "useEmailForApq":            'T',
            "scheduleAutomation":        'M',
            "nextRunDate":               null
        };
    }

    

    checkShouldPreventStateChange(transitionInfo) {
        let shouldPreventStateChange = false;
        let goingToState = transitionInfo.goingToState;
        let relationTabList = [ 'apqTypeRelApprovalGroup', 'apqTypeRelProcessReport', 'apqTypeRelTaskPlanTemplate' ];
        let apqTypeTabListWithoutListAndUiConfigTab = [ 'apqTypeActivation', 'apqTypeComments', 'apqEscalation', 'apqTypeVoidRevisionReassignment', 'apqTypeNotifications' ];
        let allowedState = [ 'app.apqtype.apqtypeactivation', 'app.apqtype.apqtypenotifications.apqtypeescalation', 'app.apqtype.apqtypevoidrevisionreassignment', 'app.apqtype.apqtypecomments', 'app.apqtype.apqtypenotifications.apqtypeescalation', 'app.apqtype.apqtypenotifications.apqnotification' ];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (apqTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        } else if (this.isLanguageEdited() && (!goingToState.startsWith('app.apqtype.apqtypeuiconfig') && !allowedState.includes(goingToState))) {
            shouldPreventStateChange = true;
        }
        return shouldPreventStateChange;
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo);
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    if (!this.domain.saveDataWarningModalActive) {
                        this.domain.saveDataWarningModalActive = true;
                        this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                    return false; 
                } else if (this.stateInfoService.getCurrentState().includes('apqtypecomments')) {
                    if (!this.hasSavedAttachmentBars) {
                        event.preventDefault();
                        let goingToState = transitionInfo.goingToState;
                        let goingToStateParams = transitionInfo.goingToStateParams;
                        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.uiRouter.stateService.go(goingToState, goingToStateParams);
                        });
                    }
                    return false; 
                }
                if (!transitionInfo.goingToState.includes("app.apqtype")) {
                    this.domain.apqTypeGridData = [];
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    validateApqType(params) {
        if (this.isNullOrEmpty(params.apqType.type)) {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_APQ_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (params.apqType.scheduleAutomation == "A" && this.isNullOrEmpty(params.apqType.nextRunDate)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_SET_A_TIME_OF_DAY_TO_RUN"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                if (!this.uiRouter.stateService.includes('apqtypeactivation')) {
                    this.domain.timeOfDayWarn = true;
                    this.uiRouter.stateService.go('app.apqtype.apqtypeactivation');
                } else {
                    this.doFocus("nextRunDate");
                }
            });
            return false;
        }
        return true;
    }

    prepareDataForUi(record) {
        record.dateModified = dateToFrmtDateDetailed(record.dateModified);
        this.convertDataForUi(record);
        record.nextRunDate = frmtDateToDate(record.nextRunDate);
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

