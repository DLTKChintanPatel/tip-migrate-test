import { RouterModule, Router } from '@angular/router';
'use strict';

import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApqTypeService } from './apqType.service';
import { ApqTypeDomain } from './apqType.domain';
import ApqTypeCommonController from './apqTypeCommonController';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../../utils/dateUtils';
import { isObjectNullOrEmpty, isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { LocalizationServiceType } from 'src/sm_client/app/common/localizationService/localizationService.type';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NavigationService } from '../../../../../services/navigation.service';

@Component({
	selector: 'apq-type',
    templateUrl: './apqType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class ApqType extends ApqTypeCommonController implements OnInit, OnDestroy {
    apqTypeService: ApqTypeService;
    apqTypeDomain: ApqTypeDomain;
    navigationService: NavigationService;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    useHistory: boolean | null;
    domain: ApqTypeDomain

    constructor(apqTypeService: ApqTypeService, apqTypeDomain: ApqTypeDomain, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("apqType", apqTypeService, apqTypeDomain, navigationService, tipSharedService, router);
        this.domain = apqTypeDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.apqTypeService = apqTypeService;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.useHistory = null;
        this.domain.allAttachmentBarComponents = [];
        this.hasSavedAttachmentBars = false;
        this.setScreenReadOnly();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        super.activate();
        if (!this.navigationService.getCurrentState().name.includes('/app/apqtype/apqtypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService(this.angularDataService);
            this.domain.localizationService.initialize(true);
        }
    }

    createLocalizationService(angularDataService) {
        let options: LocalizationServiceType = {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showWarningMessage(message),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent('UI_CONFIG_LANGUAGE_CHANGED');
            }
        }
        return new LocalizationService(this.tipSharedService, options);
    }

    isSelectingNewLanguageAllowed() {
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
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
        this.navigate(['/app/apqtype/apqtypeactivation']).then(success => {
            if (success) {
                this.domain.newRecord = true;
                this.domain.recordEdited = true;
                this.domain.saveDataDisable = false;
                this.domain.isScreenReadOnly = false;
                this.domain.currentSelectedRecord = this.getNewApqType();
            }
        });
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_TYPE_WITH_RELATIONS_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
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
            languageUpdatePromise = this.domain.localizationService?.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveChanges());
        }
    }

    saveChanges() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.currentSelectedRecord.nextRunDate = dateToFrmtDateDetailedWithoutAmPm(this.domain.currentSelectedRecord.nextRunDate, false);
            this.domain.currentSelectedRecord = this.populateNotNullableData(this.domain.currentSelectedRecord);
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
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.useHistory = null;
                        this.domain.currentSelectedRecordOriginalData = data.apqType;
                        this.prepareDataForUi(this.domain.currentSelectedRecordOriginalData);
                        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                        this.updateDmWhereUsedList();
                        this.updateApqTypeGridData();
                        this.domain.clearFlags();
                        this.setScreenReadOnly();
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

    isNextRecordEnabled() {
        return !this.domain.saveDataDisable || this.isLanguageEdited() || this.domain.relationDataEdited || this.enableNextRecord()
    }
    
    isPrevRecordEnabled() {
        return !this.domain.saveDataDisable || this.isLanguageEdited() || this.domain.relationDataEdited || this.enablePrevRecord()
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
            this.domain.clearFlags();
            this.domain.localizationService?.cancelChanges();
            this.setScreenReadOnly();
            this.domain.dispatchEvent('CANCEL_APQ_TYPE_CHANGES');
        });
    }

    toggleHistory() {
        if (!this.domain.showHistory) {
            if (!isObjectNullOrEmpty(this.domain.currentSelectedRecord)) {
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
                        this.domain.savedCurrentSelectedRecord = this.domain.currentSelectedRecordOriginalData;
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
                        this.domain.apqTypeGridResults = lodash.cloneDeep(this.domain.apqTypeGridData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecordOriginalData = this.domain.apqTypeGridResults[0];
                        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                        this.domain.isScreenReadOnly = true;
                        this.domain.dispatchEvent('APQ_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecordOriginalData = this.domain.savedCurrentSelectedRecord;
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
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
            "notifiTempltReassigned":    'Default APQ Reassignment Template',
            "notifiTempltWarnUser":      'Default APQ Warn User Template',
            "notifiTempltEscalation":    'Default APQ Escalation Template',
            "notifiTempltTaskCompleted": 'Default APQ Task Plan Template',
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
            "nextRunDate":               null,
            "validateAssignedToDueDateWp": 'F',
            "requireCommentOnDateExtended": 'F',
            "lockCustomerName":          'F',
            "customerNameValidate":      'O',
        };
    }

    validateApqType(params) {
        if (isNullOrEmpty(params.apqType.type)) {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_APQ_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (params.apqType.scheduleAutomation == "A" && isNullOrEmpty(params.apqType.nextRunDate)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_SET_A_TIME_OF_DAY_TO_RUN"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                if (!this.navigationService.getCurrentState().name.includes('apqtypeactivation')) {
                    this.domain.timeOfDayWarn = true;
                    this.navigate(['/app/apqtype/apqtypeactivation']);
                } else {
                    this.doFocus("nextRunDate");
                }
            });
            return false;
        }
        return true;
    }

    populateNotNullableData(record) {
        let defaultOValueFields = ["poNumberValidate", "snValidate", "pnValidate", "contractValidate", 
            "projectValidate","customerNumberValidate", "programValidate", "ownerValidate", "customerNameValidate"
        ];

        let defaultTValueFields = ["useEmailForApq"];
        let defaultMValueFields = ["scheduleAutomation"];

        defaultOValueFields.forEach(item=> {
            record[item] = isNullOrEmpty(record[item]) ? 'O': record[item];
        });

        defaultTValueFields.forEach(item=> {
            record[item] = isNullOrEmpty(record[item]) ? 'T': record[item];
        });

        defaultMValueFields.forEach(item=> {
            record[item] = isNullOrEmpty(record[item]) ? 'M': record[item];
        });

        record = this.populateNotNullableCheckboxData(record);

        return record;
    }

    populateNotNullableCheckboxData(record) {
        this.domain.dataToConvert.forEach(item => {
            record[item] = (record[item] === 'T' || record[item] === true ) ? 'T' : 'F';
        })
        return record;
    }

    updateDmWhereUsedList(): void {
        this.domain.allAttachmentBarComponents.forEach((att, index) => {
            const currentSettings = att.settings();
            this.domain.allAttachmentSettings[index] = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(this.domain.currentSelectedRecord.type, null,
                    null, "Type Comments", null)
            };
        });

        // Use new method with settings directly (avoids timing issues)
        if (this.domain.allAttachmentBarComponents.length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                this.domain.allAttachmentSettings,
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }
}

