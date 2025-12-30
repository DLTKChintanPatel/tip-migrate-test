'use strict';
import { Router, RouterModule } from '@angular/router';
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CmType } from "src/sm_client/app/common/dataservice/domain/cmType.model";
import { CmTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmTypeRequestDTO.model";
import { CmTypeSaveOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmTypeSaveOrUpdateRequestDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { LocalizationService } from "src/sm_client/app/common/localizationService/localizationService";
import { LocalizationServiceType } from "src/sm_client/app/common/localizationService/localizationService.type";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { copyProperties, isNullOrEmpty, isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { CmTypeDomain } from "./cmType.domain";
import { CmTypeService } from "./cmType.svc";
import { CmTypeCommonController } from "./cmTypeCommon.controller";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

@Component({
    selector: 'cm-type',
	templateUrl: './cmType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],
})
export class CmTypeComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    useHistory: boolean;

    constructor(cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService, router: Router) {
        super("cmType", cmTypeDomain, cmTypeService, tipSharedService, router);
        this.domain = cmTypeDomain;
        this.domain.isStyleEngineering = false;
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/cmtype")) {
            this.domain.clear();
        }
        this.activate();
        this.setAccess();
        // this.useHistory = null;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    activate(): void {
        super.activate();
        if (!this.tipSharedService.stateInfoService.getCurrentState().includes('/app/cmtype/cmtypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }
    }

    createLocalizationService(): LocalizationService {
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

    isSelectingNewLanguageAllowed(): boolean {
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled(): boolean {
        return this.userData.isWebAdmin;
    }

    isLanguageEdited(): boolean {
        return this.domain.localizationService?.edited;
    }

    disablePrevRecord(): boolean {
        return this.domain.currentRecordIndex < 1 || this.domain.cmTypeGridResults.length == 0;
    }

    prevRecord(): void {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
    }

    disableNextRecord(): boolean {
        return this.domain.currentRecordIndex >= this.domain.cmTypeGridResults.length - 1 || this.domain.cmTypeGridResults.length == 0;
    }

    nextRecord(): void {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord(): void {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord(): void {
        this.domain.currentRecordIndex = this.domain.cmTypeGridResults.length - 1;
        this.setRecord(this.domain.cmTypeGridResults[this.domain.currentRecordIndex]);
    }

    createNewCmType(): void {
        this.domain.newRecord = true;
        this.domain.currentSelectedRecord = this.domain.getNewRecord(this.userData);
        this.setAccess();
        this.navigateToActivationTab();
        this.dataModified();
    }

    openDeleteConfirmModal(): void {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_TYPE_WITH_RELATIONS_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.checkIfTypeIsAssociatedWithActiveCmRecord();
            }
        });
    }

    checkIfTypeIsAssociatedWithActiveCmRecord(): void {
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

    loadCmListForDelete(params: QueryRequestDTO): void {
        this.cmTypeService.queryCmList(params).subscribe(data => {
            if (data.message && data.message != 'RESULT_EXCEEDED_MAX_RECORD_COUNT') {
                this.showWarningMessage(data.message);
            } else {
                if (data.cmResultDTOList && data.cmResultDTOList.length > 0) {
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

    deleteSelectedRecord(): void {
        let params: CmTypeRequestDTO = {
            "type":         this.domain.currentSelectedRecord.type,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.cmTypeService.deleteCmType(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid(): void {
        let index = this.domain.cmTypeGridData.findIndex(row => row.type == this.domain.currentSelectedRecord.type && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
        if (index != -1) {
            this.domain.cmTypeGridData.splice(index, 1);
            index = this.domain.cmTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            this.domain.cmTypeGridResults.splice(index, 1);
            if (this.domain.cmTypeGridResults.length > 0) {
                if (this.domain.cmTypeGridResults.length == index) {
                    index--;
                }
                this.domain.currentRecordIndex = index;
                this.domain.currentSelectedRecord = this.domain.cmTypeGridResults[this.domain.currentRecordIndex];
                this.domain.dispatchEvent('CM_TYPE_RECORD_DELETED');
            } else {
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = {};
            }
        }
    }

    saveAllChanges(): void {
        let languageUpdatePromise = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveChanges());
        }
    }

    saveChanges(): void {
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
                        this.showWarningMessage(data.message);
                    } else {
                        this.useHistory = null;
                        data.cmType.dateModified = dateToFrmtDateDetailed(data.cmType.dateModified);
                        this.updateDmWhereUsedList();
                        this.updateCmTypeGridData(data.cmType, true);
                    }
                });
            });
        }
    }

    validateCmType(cmType: CmType): boolean {
        if (isNullOrEmpty(cmType.type)) {
            this.showWarningMessage("ENTER_CM_TYPE");
            return false;
        }
        return true;
    }

    updateCmTypeGridData(cmTypeRecord: CmType, afterRecordSaved: boolean): void {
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

    cancelChanges(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.useHistory = null;
            this.domain.clearFlags();
            this.domain.localizationService?.cancelChanges();
            if(this.domain.currentSelectedRecordOriginalData) {
                let rowIndex = this.domain.cmTypeGridData.findIndex(cmType => cmType.cmTypePk == this.domain.currentSelectedRecordOriginalData.cmTypePk);
                if(rowIndex > -1) {
                    this.domain.cmTypeGridData[rowIndex] = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                }
                rowIndex = this.domain.cmTypeGridResults.findIndex(cmType => cmType.cmTypePk == this.domain.currentSelectedRecordOriginalData.cmTypePk);
                if(rowIndex > -1) {
                    this.domain.cmTypeGridResults[rowIndex] = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                }
            }
            this.setRecord(this.domain.currentSelectedRecordOriginalData);
        });
    }

    toggleHistory(): void {
        if (!this.domain.showHistory) {
            if (!isObjectNullOrEmpty(this.domain.currentSelectedRecord)) {
                let params: CmTypeRequestDTO = {
                    "type":         this.domain.currentSelectedRecord.type,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.cmTypeService.getCmTypeHistList(params).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.domain.showHistory = true;

                        this.domain.savedCurrentRecordIndex = this.domain.cmTypeGridData.findIndex(cmType => cmType.cmTypePk == this.domain.currentSelectedRecord.cmTypePk);
                        this.domain.savedCurrentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.savedCmTypeGridData = lodash.cloneDeep(this.domain.cmTypeGridData);
                        this.domain.savedCmTypeGridResults = lodash.cloneDeep(this.domain.cmTypeGridData);
                        this.domain.savedIsScreenReadOnly = lodash.cloneDeep(this.domain.isScreenReadOnly);
                        this.domain.savedGridSettings = lodash.cloneDeep(this.domain.gridSettings);

                        let cmTypeList: CmType[] = [];
                        data.cmTypeHistList.forEach(cmTypeHist => {
                            let cmType = this.domain.getNewRecord(this.userData);
                            copyProperties(cmTypeHist, cmType);
                            dateToFrmtDateDetailed(cmType.dateModified);
                            cmTypeList.push(cmType);
                        });
                        
                        this.domain.cmTypeGridData = lodash.cloneDeep(cmTypeList);
                        this.domain.cmTypeGridResults = lodash.cloneDeep(cmTypeList);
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

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBars && this.domain.allAttachmentBars.length > 0) {
            const firstAttachment = this.domain.allAttachmentBars[0];
            const currentSettings = firstAttachment.settings();
            this.domain.attachmentSettings = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(this.domain.currentSelectedRecord.type, null,
                    null, "Type Comments", null)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.domain.attachmentSettings],
                this.domain.allAttachmentBars[0].attachmentService,
                this.domain.allAttachmentBars[0].lang()
            );
        }
    }
}
