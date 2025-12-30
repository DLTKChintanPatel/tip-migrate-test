import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
'use strict';
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RskTypeHist } from "src/sm_client/app/common/dataservice/domain/rskTypeHist.model";
import { RskTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskTypeRequestDTO.model";
import { RskTypeSaveOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskTypeSaveOrUpdateRequestDTO.model";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull, isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { RskTypeDomain } from "./rskType.domain";
import { RskTypeService } from "./rskType.svc";
import { RskTypeCommonController } from "./rskTypeCommon.controller";
import { RskTypeDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskTypeDeleteRequestDTO.model";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

@Component({
    selector: 'rsk-type',
	templateUrl: './rskType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class RskTypeComponent extends RskTypeCommonController implements OnInit, OnDestroy {
    useHistory: boolean;

    constructor(domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskType", domain, rskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/rsktype")) {
            this.domain.clear();
        }
        this.useHistory = null;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    disablePrevRecord(): boolean {
        return this.domain.currentRecordIndex < 1 || this.domain.rskTypeGridResults.length == 0;
    }

    prevRecord(): void {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.rskTypeGridResults[this.domain.currentRecordIndex]);
    }

    disableNextRecord(): boolean {
        return this.domain.currentRecordIndex >= this.domain.rskTypeGridResults.length - 1 || this.domain.rskTypeGridResults.length == 0;
    }

    nextRecord(): void {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.rskTypeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord(): void {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.rskTypeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord(): void {
        this.domain.currentRecordIndex = this.domain.rskTypeGridResults.length - 1;
        this.setRecord(this.domain.rskTypeGridResults[this.domain.currentRecordIndex]);
    }

    createNewRskType(): void {
        this.domain.newRecord = true;
        this.domain.currentSelectedRecord = this.domain.getNewRecord(this.userData);
        this.setAccess();
        this.navigateToActivationTab();
        this.dataModified();
    }

    openDeleteConfirmModal(): void {
        this.showMessage("DELETE_TYPE_WITH_RELATIONS_CONFIRM", MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord(false);
            }
        });
    }

    deleteSelectedRecord(override: boolean): void {
        let params: RskTypeDeleteRequestDTO = {
            "type":         this.domain.currentSelectedRecord.type,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "override":     override
        };
        this.rskTypeService.deleteRskType(params).subscribe(data => {
            if (data.message == 'NON_CLS_NON_VD_RSK_RECORDS_BELONG_TO_RSK_TYPE') {
                this.showMessage('NON_CLS_NON_VD_RSK_RECORDS_BELONG_TO_RSK_TYPE', MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == MESSAGE_DIALOG_BOX.YES) {
                        this.deleteSelectedRecord(true);
                    }
                });
            } else if (data.message) {
                this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid(): void {
        if (this.domain.rskTypeGridData.length > 0) {
            let index: number = this.domain.rskTypeGridData.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
            if (index != -1) {
                this.domain.rskTypeGridData.splice(index, 1);
                index = this.domain.rskTypeGridResults.findIndex(item => item.type === this.domain.currentSelectedRecord.type);
                this.domain.rskTypeGridResults.splice(index, 1);
                if (this.domain.rskTypeGridResults.length > 0) {
                    if (this.domain.rskTypeGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.domain.currentSelectedRecord = this.domain.rskTypeGridResults[this.domain.currentRecordIndex];
                    this.domain.dispatchEvent('RSK_TYPE_RECORD_DELETED');
                } else {
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    saveAllChanges(): void {
        let languageUpdatePromise: Promise<boolean> = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveChanges());
        }
    }

    saveChanges(): void {
        let params: RskTypeSaveOrUpdateRequestDTO = {
            "rskType":           lodash.cloneDeep(this.domain.currentSelectedRecord),
            "isNew":             this.domain.newRecord,
            "useHistory":        this.useHistory,
            "isCommentsUpdated": this.domain.isCommentsUpdated,
            "comments":          this.domain.comments,
            "businessUnit":      this.userData.businessUnit
        };

        if (this.validateRskType(params.rskType)) {
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
                this.rskTypeService.saveOrUpdateRskType(params).subscribe(data => {
                    if (data.message == "RSK_TYPE_ALREADY_EXISTS_IN_HISTORY") {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.useHistory = true;
                            } else {
                                this.useHistory = false;
                            }
                            this.saveChanges();
                        });
                    } else if (data.message) {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                        this.useHistory = null;
                    } else {
                        this.useHistory = null;
                        this.updateDmWhereUsedList();
                        this.updateRskTypeGridData(data.rskType, true);
                    }
                });
            });
        }
    }

    validateRskType(rskType: RskTypeHist): boolean {
        if (isNullOrEmpty(rskType.type)) {
            this.showMessage("ENTER_RSK_TYPE", MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        let riskImpactThresFields: string[] = [ "riskPriorityMedThres", "riskPriorityHighThres", "riskPriorityExtrThres" ];
        let emptyRiskImpactThresField: string = null;

        riskImpactThresFields.some(field => {
            if (isNullOrEmptyString(emptyRiskImpactThresField) && isNullOrEmptyZeroAsNotNull(rskType[field])) {
                emptyRiskImpactThresField = field;
                return true;
            }
            return false;
        });

        if (!isNullOrEmpty(emptyRiskImpactThresField)) {
            this.showMessage("SET_NUMERIC_VALUE_FOR_RISK_IMPACT_THRESHOLD", MESSAGE_DIALOG_BOX.OK).then(()=>{
                this.doFocus(emptyRiskImpactThresField);
            });
            return false;
        }
        return this.validateEvaluationIndicators();
    }

    validateEvaluationIndicators(): boolean{
        let evaluationIndicatorFields: string[] = [
            "riskEvalAcceptable",
            "riskEvalRare",
            "riskEvalTolerable",
            "riskEvalImprobable",
            "riskEvalUndesirable",
            "riskEvalPossible",
            "riskEvalIntolerable",
            "riskEvalProbable"
        ];

        for (let indicator of evaluationIndicatorFields) {
            if (this.domain.currentSelectedRecord && isNullOrEmpty(this.domain.currentSelectedRecord[indicator])) {
                this.showMessage("RISK_EVALUATION_INDICATOR_WARNING", MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus(indicator);
                });
                return false;
            }
        }
        return true;
    }

    updateRskTypeGridData(rskTypeRecord: RskTypeHist, afterRecordSaved: boolean): void {
        if (this.domain.newRecord == true) {
            this.domain.rskTypeGridData.push(rskTypeRecord);
            this.domain.rskTypeGridResults.push(rskTypeRecord);
            this.domain.currentRecordIndex = this.domain.rskTypeGridResults.length - 1;
        } else {
            let index: number = this.domain.rskTypeGridData.findIndex(row => row.type == rskTypeRecord.type && row.businessUnit == rskTypeRecord.businessUnit);
            if (index != -1) {
                this.domain.rskTypeGridData[index] = rskTypeRecord;
            }
            this.domain.rskTypeGridResults[this.domain.currentRecordIndex] = rskTypeRecord;
        }
        this.domain.clearFlags();
        this.setRecord(rskTypeRecord, afterRecordSaved);
    }

    cancelChanges(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.useHistory = null;
            this.domain.clearFlags();
            this.domain.localizationService?.cancelChanges();
            if(this.domain.currentSelectedRecordOriginalData) {
                let rowIndex = this.domain.rskTypeGridData.findIndex(rskType => rskType.rskTypePk == this.domain.currentSelectedRecordOriginalData.rskTypePk);
                if(rowIndex > -1) {
                    this.domain.rskTypeGridData[rowIndex] = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                }
                rowIndex = this.domain.rskTypeGridResults.findIndex(rskType => rskType.rskTypePk == this.domain.currentSelectedRecordOriginalData.rskTypePk);
                if(rowIndex > -1) {
                    this.domain.rskTypeGridResults[rowIndex] = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                }
            }
            this.setRecord(this.domain.currentSelectedRecordOriginalData);
        });
    }

    toggleHistory(): void {
        if (!this.domain.showHistory) {
            if (!isObjectNullOrEmpty(this.domain.currentSelectedRecord)) {
                let params: RskTypeRequestDTO = {
                    "type":         this.domain.currentSelectedRecord.type,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.rskTypeService.getRskTypeHistList(params).subscribe(data => {
                    if (data.message) {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.rskTypeGridData.findIndex(rskType => rskType.rskTypePk == this.domain.currentSelectedRecord.rskTypePk);
                        this.domain.savedCurrentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.savedRskTypeGridData = lodash.cloneDeep(this.domain.rskTypeGridData);
                        this.domain.savedRskTypeGridResults = lodash.cloneDeep(this.domain.rskTypeGridData);
                        this.domain.savedIsScreenReadOnly = lodash.cloneDeep(this.domain.isScreenReadOnly);
                        this.domain.savedGridSettings = lodash.cloneDeep(this.domain.gridSettings);
                        this.domain.rskTypeGridData = lodash.cloneDeep(data.rskTypeHistList);
                        this.domain.rskTypeGridResults = lodash.cloneDeep(data.rskTypeHistList);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.rskTypeGridResults[0];
                        this.domain.isScreenReadOnly = true;
                        this.domain.gridSettings = {};
                        this.navigateToListTab();
                        this.domain.dispatchEvent('RSK_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.rskTypeGridData = this.domain.savedRskTypeGridData;
            this.domain.currentSelectedRecord = this.domain.rskTypeGridData.find(row => {
                return row.type == this.domain.savedCurrentSelectedRecord.type && 
                    row.typeRev == this.domain.savedCurrentSelectedRecord.typeRev && 
                    row.businessUnit == this.domain.savedCurrentSelectedRecord.businessUnit;
            });
            this.domain.rskTypeGridResults = this.domain.savedRskTypeGridResults;
            this.domain.isScreenReadOnly = this.domain.savedIsScreenReadOnly;
            this.domain.gridSettings = this.domain.savedGridSettings;
            this.navigateToListTab();
            this.domain.dispatchEvent('RSK_SHOW_HISTORY_CHANGED');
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
                firstAttachment.attachmentService,
                firstAttachment.lang()
            );
        }
    }
}
