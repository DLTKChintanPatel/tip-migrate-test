import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from "@angular/core";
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
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskTypeComponent extends RskTypeCommonController implements OnInit, OnDestroy {
    useHistory: boolean;

    constructor(domain: RskTypeDomain, readonly rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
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
        return this.domain.getCurrentRecordIndex() < 1 || this.domain.getRskTypeGridResults().length == 0;
    }

    prevRecord(): void {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        this.setRecord(this.domain.getRskTypeGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    disableNextRecord(): boolean {
        return this.domain.getCurrentRecordIndex() >= this.domain.getRskTypeGridResults().length - 1 || this.domain.getRskTypeGridResults().length == 0;
    }

    nextRecord(): void {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() + 1);
        this.setRecord(this.domain.getRskTypeGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    firstRecord(): void {
        this.domain.setCurrentRecordIndex(0);
        this.setRecord(this.domain.getRskTypeGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    lastRecord(): void {
        this.domain.setCurrentRecordIndex(this.domain.getRskTypeGridResults().length - 1);
        this.setRecord(this.domain.getRskTypeGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    createNewRskType(): void {
        this.domain.setNewRecord(true);
        this.domain.setCurrentSelectedRecord(this.domain.getNewRecord(this.userData));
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
        const currentRecord = this.domain.getCurrentSelectedRecord();
        let params: RskTypeDeleteRequestDTO = {
            "type":         currentRecord.type,
            "businessUnit": currentRecord.businessUnit,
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
        const gridData = this.domain.getRskTypeGridData();
        const currentRecord = this.domain.getCurrentSelectedRecord();

        if (gridData.length > 0) {
            let index: number = gridData.findIndex(item => item.type === currentRecord.type);
            if (index != -1) {
                const updatedGridData = [...gridData];
                updatedGridData.splice(index, 1);
                this.domain.setRskTypeGridData(updatedGridData);

                const gridResults = this.domain.getRskTypeGridResults();
                index = gridResults.findIndex(item => item.type === currentRecord.type);
                const updatedGridResults = [...gridResults];
                updatedGridResults.splice(index, 1);
                this.domain.setRskTypeGridResults(updatedGridResults);

                if (updatedGridResults.length > 0) {
                    if (updatedGridResults.length == index) {
                        index--;
                    }
                    this.domain.setCurrentRecordIndex(index);
                    this.domain.setCurrentSelectedRecord(updatedGridResults[index]);
                    this.domain.dispatchEvent('RSK_TYPE_RECORD_DELETED');
                } else {
                    this.domain.setCurrentRecordIndex(-1);
                    this.domain.setCurrentSelectedRecord({});
                }
            }
        }
    }

    saveAllChanges(): void {
        const saveDisabled = this.domain.getSaveDataDisable();
        let languageUpdatePromise: Promise<boolean> = Promise.resolve(!saveDisabled);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!saveDisabled) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveChanges());
        }
    }

    saveChanges(): void {
        let params: RskTypeSaveOrUpdateRequestDTO = {
            "rskType":           structuredClone(this.domain.getCurrentSelectedRecord()),
            "isNew":             this.domain.isNewRecord(),
            "useHistory":        this.useHistory,
            "isCommentsUpdated": this.domain.getIsCommentsUpdated(),
            "comments":          this.domain.getComments(),
            "businessUnit":      this.userData.businessUnit
        };

        if (this.validateRskType(params.rskType)) {
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.getAllAttachmentBars()).then(() => {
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

        const currentRecord = this.domain.getCurrentSelectedRecord();
        for (let indicator of evaluationIndicatorFields) {
            if (currentRecord && isNullOrEmpty(currentRecord[indicator])) {
                this.showMessage("RISK_EVALUATION_INDICATOR_WARNING", MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus(indicator);
                });
                return false;
            }
        }
        return true;
    }

    updateRskTypeGridData(rskTypeRecord: RskTypeHist, afterRecordSaved: boolean): void {
        if (this.domain.isNewRecord() == true) {
            const updatedGridData = [...this.domain.getRskTypeGridData(), rskTypeRecord];
            const updatedGridResults = [...this.domain.getRskTypeGridResults(), rskTypeRecord];
            this.domain.setRskTypeGridData(updatedGridData);
            this.domain.setRskTypeGridResults(updatedGridResults);
            this.domain.setCurrentRecordIndex(updatedGridResults.length - 1);
        } else {
            const gridData = this.domain.getRskTypeGridData();
            let index: number = gridData.findIndex(row => row.type == rskTypeRecord.type && row.businessUnit == rskTypeRecord.businessUnit);
            if (index != -1) {
                const updatedGridData = [...gridData];
                updatedGridData[index] = rskTypeRecord;
                this.domain.setRskTypeGridData(updatedGridData);
            }
            const gridResults = this.domain.getRskTypeGridResults();
            const currentIndex = this.domain.getCurrentRecordIndex();
            const updatedGridResults = [...gridResults];
            updatedGridResults[currentIndex] = rskTypeRecord;
            this.domain.setRskTypeGridResults(updatedGridResults);
        }
        this.domain.clearFlags();
        this.setRecord(rskTypeRecord, afterRecordSaved);
    }

    cancelChanges(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.getAllAttachmentBars()).then(() => {
            this.useHistory = null;
            this.domain.clearFlags();
            this.domain.localizationService?.cancelChanges();
            const originalData = this.domain.getCurrentSelectedRecordOriginalData();
            if(originalData) {
                const gridData = this.domain.getRskTypeGridData();
                let rowIndex = gridData.findIndex(rskType => rskType.rskTypePk == originalData.rskTypePk);
                if(rowIndex > -1) {
                    const updatedGridData = [...gridData];
                    updatedGridData[rowIndex] = structuredClone(originalData);
                    this.domain.setRskTypeGridData(updatedGridData);
                }
                const gridResults = this.domain.getRskTypeGridResults();
                rowIndex = gridResults.findIndex(rskType => rskType.rskTypePk == originalData.rskTypePk);
                if(rowIndex > -1) {
                    const updatedGridResults = [...gridResults];
                    updatedGridResults[rowIndex] = structuredClone(originalData);
                    this.domain.setRskTypeGridResults(updatedGridResults);
                }
            }
            this.setRecord(originalData);
        });
    }

    toggleHistory(): void {
        const currentRecord = this.domain.getCurrentSelectedRecord();
        if (!this.domain.getShowHistory()) {
            if (!isObjectNullOrEmpty(currentRecord)) {
                let params: RskTypeRequestDTO = {
                    "type":         currentRecord.type,
                    "businessUnit": currentRecord.businessUnit
                };
                this.rskTypeService.getRskTypeHistList(params).subscribe(data => {
                    if (data.message) {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.setShowHistory(true);
                        const gridData = this.domain.getRskTypeGridData();
                        this.domain.setSavedCurrentRecordIndex(gridData.findIndex(rskType => rskType.rskTypePk == currentRecord.rskTypePk));
                        this.domain.setSavedCurrentSelectedRecord(structuredClone(currentRecord));
                        this.domain.setSavedRskTypeGridData(structuredClone(gridData));
                        this.domain.setSavedRskTypeGridResults(structuredClone(gridData));
                        this.domain.setSavedIsScreenReadOnly(this.domain.getIsScreenReadOnly());
                        this.domain.setSavedGridSettings(structuredClone(this.domain.getGridSetting()));
                        this.domain.setRskTypeGridData(structuredClone(data.rskTypeHistList));
                        this.domain.setRskTypeGridResults(structuredClone(data.rskTypeHistList));
                        this.domain.setCurrentRecordIndex(0);
                        this.domain.setCurrentSelectedRecord(data.rskTypeHistList[0]);
                        this.domain.setIsScreenReadOnly(true);
                        this.domain.setGridSetting({});
                        this.navigateToListTab();
                        this.domain.dispatchEvent('RSK_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.setShowHistory(false);
            this.domain.setCurrentRecordIndex(this.domain.getSavedCurrentRecordIndex());
            const savedGridData = this.domain.getSavedRskTypeGridData();
            this.domain.setRskTypeGridData(savedGridData);
            const savedSelectedRecord = this.domain.getSavedCurrentSelectedRecord();
            const foundRecord = savedGridData.find(row => {
                return row.type == savedSelectedRecord.type &&
                    row.typeRev == savedSelectedRecord.typeRev &&
                    row.businessUnit == savedSelectedRecord.businessUnit;
            });
            this.domain.setCurrentSelectedRecord(foundRecord);
            this.domain.setRskTypeGridResults(this.domain.getSavedRskTypeGridResults());
            this.domain.setIsScreenReadOnly(this.domain.getSavedIsScreenReadOnly());
            this.domain.setGridSetting(this.domain.getSavedGridSettings());
            this.navigateToListTab();
            this.domain.dispatchEvent('RSK_SHOW_HISTORY_CHANGED');
        }
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBars && this.domain.allAttachmentBars.length > 0) {
            const currentRecord = this.domain.getCurrentSelectedRecord();
            const firstAttachment = this.domain.allAttachmentBars[0];
            const currentSettings = firstAttachment.settings();
            this.domain.attachmentSettings = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: currentRecord.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(currentRecord.type, null,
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
