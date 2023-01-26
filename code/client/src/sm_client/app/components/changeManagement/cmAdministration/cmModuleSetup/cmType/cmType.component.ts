// LINT_TAG 7E6AD2B4F77B7B7FEC32A1CC54A6E2B97B6E087A8C870FF8AD2F4B912C7CB9AF
'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import lodash from "lodash";
import { CmType } from "src/sm_client/app/common/dataservice/domain/cmType.model";
import { CmTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmTypeRequestDTO.model";
import { CmTypeSaveOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmTypeSaveOrUpdateRequestDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { LocalizationService } from "src/sm_client/app/common/localizationServiceAngular/localizationService";
import { LocalizationServiceType } from "src/sm_client/app/common/localizationServiceAngular/localizationService.type";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { CmTypeDomain } from "./cmType.domain";
import { CmTypeService } from "./cmType.svc";
import { CmTypeCommonController } from "./cmTypeCommon.controller";

@Component({
    selector: 'cm-type',
	templateUrl: './cmType.html'
})
export class CmTypeComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    useHistory: boolean;

    constructor(cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmType", cmTypeDomain, cmTypeService, tipSharedService);
        this.domain.isStyleEngineering = false;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.setAccess();
        this.useHistory = false;
        
        this.subscribeToEventQueueService(this.domain, "CM_TYPE_RECORD_CHANGED", () => {
            this.setAccess();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    activate() {
        super.activate();
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('app.cmtype.cmtypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }
    }

    createLocalizationService() {
        let options: LocalizationServiceType = {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showWarningMessage(message),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent("UI_CONFIG_LANGUAGE_CHANGED_BROADCAST");
            }
        };
        return this.domain.localizationService = new LocalizationService(this.tipSharedService, options);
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

    disablePrevRecord() {
        return this.domain.currentRecordIndex < 1 || this.domain.cmTypeGridResults.length == 0;
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
    }

    disableNextRecord() {
        return this.domain.currentRecordIndex >= this.domain.cmTypeGridResults.length - 1 || this.domain.cmTypeGridResults.length == 0;
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.cmTypeGridResults.length - 1;
        this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
    }

    createNewCmType() {
        this.domain.newRecord = true;
        this.domain.currentSelectedRecord = this.getNewCmType();
        this.navigateToActivationTab();
        this.dataModified();
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_TYPE_WITH_RELATIONS_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.checkIfTypeIsAssociatedWithActiveCmRecord();
            }
        });
    }

    checkIfTypeIsAssociatedWithActiveCmRecord() {
        let params: QueryRequestDTO = {
            "queryType": "CM"
        };

        let conditions = {
            "relation":   "AND",
            "conditions": [
                {
                    "columnValue":    1265,
                    "operationValue": "452",
                    "criteriaValue":  [ this.domain.currentSelectedRecord.type ]
                },
                {
                    "columnValue":    1264,
                    "operationValue": "20",
                    "criteriaValue":  [ "VD" ]
                },
                {
                    "columnValue":    1264,
                    "operationValue": "20",
                    "criteriaValue":  [ "CLS" ]
                }
            ]
        };
        params.conditions = JSON.stringify(conditions);
        params.showDetail = false;

        this.loadCmListForDelete(params);
    }

    loadCmListForDelete(params) {
        this.dataService.queryCmList(params).subscribe(data => {
            if (data.data.message && data.data.message != 'RESULT_EXCEEDED_MAX_RECORD_COUNT') {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.data.cmResultDTOList && data.data.cmResultDTOList.length > 0) {
                    let warningMessage = this.getVariMessage('CM_TYPE_YOU_ARE_DELETING_IS_USED_BY_ACTIVE_DOCUMENT_DO_YOU_WISH_TO_CONTINUE');
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            this.deleteSelectedRecord();
                        }
                    });
                } else {
                    this.deleteSelectedRecord();
                }
            }
        });
    }

    deleteSelectedRecord() {
        let params: CmTypeRequestDTO = {
            "type":         this.domain.currentSelectedRecord.type,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.cmTypeService.deleteCmType(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        let index = this.domain.cmTypeGridData.findIndex(row => row.type == this.domain.currentSelectedRecord.type && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
        if (index != -1) {
            this.domain.cmTypeGridData.splice(index, 1);
        }
        if (this.domain.cmTypeGridResults.length > 0) {
            this.domain.cmTypeGridResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
            this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);

            this.domain.clearFlags();
            this.domain.dispatchEvent('CM_TYPE_RECORD_DELETED');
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
        let params: CmTypeSaveOrUpdateRequestDTO = {
            "cmType":            lodash.cloneDeep(this.domain.currentSelectedRecord),
            "newRecord":         this.domain.newRecord,
            "useHistory":        this.useHistory,
            "isCommentsUpdated": this.domain.isCommentsUpdated,
            "comments":          this.domain.comments
        };

        if (this.validateCmType(params.cmType)) {
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
                this.cmTypeService.saveOrUpdateCmType(params).subscribe(data => {
                    if (data.message == "DUPLICATE_CM_TYPE_USE_HISTORY") {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.useHistory = true;
                            } else {
                                this.useHistory = false;
                            }
                            this.saveChanges();
                        });
                    } else if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.useHistory = false;
                        data.cmType.dateModified = dateToFrmtDateDetailed(data.cmType.dateModified);
                        this.updateCmTypeGridData(data.cmType, true);
                    }
                });
            });
        }
    }

    updateCmTypeGridData(cmTypeRecord: CmType, afterRecordSaved: boolean) {
        if (this.domain.newRecord == true) {
            this.domain.cmTypeGridData.push(cmTypeRecord);
            this.domain.cmTypeGridResults.push(cmTypeRecord);
            this.domain.currentRecordIndex = this.domain.cmTypeGridResults.length - 1;
        } else {
            let index = this.domain.cmTypeGridData.findIndex(row => row.type == cmTypeRecord.type && row.businessUnit == cmTypeRecord.businessUnit);
            if (index != -1) {
                this.domain.cmTypeGridData[index] = cmTypeRecord;
            }
            this.domain.cmTypeGridResults[this.domain.currentRecordIndex] = cmTypeRecord;
        }
        this.domain.clearFlags();
        this.setRecord(cmTypeRecord, afterRecordSaved);
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.useHistory = false;
            this.domain.clearFlags();
            this.domain.localizationService?.cancelChanges();
            this.setRecord(this.domain.currentSelectedRecordOriginalData);
        });
    }

    toggleHistory() {
        if (!this.domain.showHistory) {
            if (this.domain.currentSelectedRecord) {
                let params: CmTypeRequestDTO = {
                    "type":         this.domain.currentSelectedRecord.type,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.cmTypeService.getCmTypeHistList(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;

                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.savedCmTypeGridData = lodash.cloneDeep(this.domain.cmTypeGridData);
                        this.domain.savedCmTypeGridResults = lodash.cloneDeep(this.domain.cmTypeGridResults);
                        this.domain.savedIsScreenReadOnly = lodash.cloneDeep(this.domain.isScreenReadOnly);
                        this.domain.savedGridSettings = lodash.cloneDeep(this.domain.gridSettings);

                        data.cmTypeHistList.forEach(record => record.dateModified = dateToFrmtDateDetailed(record.dateModified));
                        this.domain.cmTypeGridData = lodash.cloneDeep(data.cmTypeHistList);
                        this.domain.cmTypeGridResults = lodash.cloneDeep(data.cmTypeHistList);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.cmTypeGridResults[0];
                        this.domain.isScreenReadOnly = true;
                        this.domain.gridSettings = {};
                        this.navigateToListTab();
                        this.domain.dispatchEvent('CM_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.cmTypeGridData = this.domain.savedCmTypeGridData;
            this.domain.cmTypeGridResults = this.domain.savedCmTypeGridResults;
            this.domain.isScreenReadOnly = this.domain.savedIsScreenReadOnly;
            this.domain.gridSettings = this.domain.savedGridSettings;
            this.navigateToListTab();
            this.domain.dispatchEvent('CM_SHOW_HISTORY_CHANGED');
        }
    }

    getNewCmType(): CmType {
        return {
            "type":                      "",
            "typeRev":                   0,
            "typeDesc":                  null,
            "typeOrder":                 null,
            "cmStyle":                   "standardChangeRequest",
            "autoAssignAuthorWa":        "F",
            "autoAssignAuthorWcl":       "F",
            "restrictTaskCompletion":    "F",
            "editTaskPlanDateComplete":  "F",
            "activateParallelEmails":    "F",
            "defaultDateDue":            20,
            "loginApprWpAssignee":       null,
            "loginApprWpCcEmail":        null,
            "loginApprWpPriInterCont":   "F",
            "loginApprWclAssignee":      null,
            "loginApprWclCcEmail":       null,
            "loginApprWclPriInterCont":  "F",
            "reqlinkedCaClsBefCompCm":   "F",
            "transferTextGenCA":         "T",
            "useCmTypeToCaTypeRel":      "F",
            "reqCategoryCode":           "T",
            "reqChangeClassification":   "T",
            "reqChangeDesc":             "T",
            "reqChangeEffectivity":      "T",
            "reqChangePriority":         "T",
            "reqDmNumber":               "T",
            "reqReasonForChange":        "T",
            "alwVdFromNew":              "T",
            "alwVdFromWp":               "T",
            "alwVdFromWa":               "T",
            "alwVdFromWcl":              "T",
            "alwVdFromCls":              "T",
            "restrictCls":               "F",
            "alwRvrsFromCls":            "F",
            "rvrsCmntPrmpt":             "F",
            "forceReverseComment":       "F",
            "reasCmntPrmpt":             "F",
            "forceReassignComment":      "F",
            "resetEscIfReassign":        "T",
            "limitReassignToAuthor":     "F",
            "forceCmSummary":            "F",
            "snValidate":                "O",
            "pnValidate":                "O",
            "contractValidate":          "O",
            "projectValidate":           "O",
            "poNumberValidate":          "O",
            "programValidate":           "O",
            "customerNumberValidate":    "O",
            "lockSupplierFld":           "F",
            "lockPnFld":                 "F",
            "lockContractFld":           "F",
            "lockProjectFld":            "F",
            "lockPoFld":                 "F",
            "lockPlannerFld":            "F",
            "lockProgramFld":            "F",
            "lockCustomerNumber":        "F",
            "lockPoLineFld":             "F",
            "lockSiteCode":              "F",
            "lockBuyerFld":              "F",
            "ownerValidate":             "O",
            "reqTaskActionDueDate":      "F",
            "sendTaskEmailAssigned":     "T",
            "sendTaskEmailApproved":     "T",
            "sendTaskEmailPrior":        "T",
            "sendEmailReassigned":       "T",
            "attachmentGrp":             0,
            "usingCaTrace":              "F",
            "commentsMtsn":              0,
            "businessUnit":              this.userData.businessUnit,
            "useEmailForCm":             "T",
            "notifiTempltReassigned":    'Default CM Reassignment Template',
            "notifiTempltWarnUser":      'Default CM Warn User Template',
            "notifiTempltEscalation":    'Default CM Escalation Template',
            "notifiTempltTaskCompleted": 'Default CM Task Plan Template',
        };
    }

    validateCmType(cmType: CmType) {
        if (isNullOrEmpty(cmType.type)) {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_CM_TYPE"), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    isLanguageEdited() {
        return this.domain.localizationService?.edited;
    }

    showWarningMessage(msg: string) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), MESSAGE_DIALOG_BOX.OK);
    }
}
