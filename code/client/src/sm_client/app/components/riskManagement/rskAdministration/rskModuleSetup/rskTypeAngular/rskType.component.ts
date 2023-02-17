'use strict';
import lodash from "lodash";
import { Component, OnInit, OnDestroy } from "@angular/core";
import { RskType } from "src/sm_client/app/common/dataservice/domain/rskType.model";
import { RskTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskTypeRequestDTO.model";
import { RskTypeSaveOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskTypeSaveOrUpdateRequestDTO.model";
import { LocalizationService } from "src/sm_client/app/common/localizationServiceAngular/localizationService";
import { LocalizationServiceType } from "src/sm_client/app/common/localizationServiceAngular/localizationService.type";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { copyProperties, isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { RskTypeDomain } from "./rskType.domain";
import { RskTypeService } from "./rskType.svc";
import { RskTypeCommonController } from "./rskTypeCommon.controller";

@Component({
    selector: 'rsk-type',
	templateUrl: './rskType.html'
})
export class RskTypeComponent extends RskTypeCommonController implements OnInit, OnDestroy {
    useHistory: boolean;

    constructor(domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService) {
        super("rskType", domain, rskTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.setAccess();
        this.domain.isStyleEngineering = false;
        this.useHistory = null;
        
        // this.subscribeToEventQueueService(this.domain, "RSK_TYPE_RECORD_CHANGED", () => {
        //     this.setAccess();
        // });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    activate(): void {
        super.activate();
        if (!this.tipSharedService.stateInfoService.getCurrentState().includes('app.cmtype.cmtypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }
    }

    createLocalizationService(): LocalizationService {
        let options: LocalizationServiceType = {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showMessage(message, MESSAGE_DIALOG_BOX.OK),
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
            this.showMessage("SAVE_DATA_WARNING", MESSAGE_DIALOG_BOX.OK);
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
        this.navigateToActivationTab();
        this.dataModified();
    }

    openDeleteConfirmModal(): void {
        this.showMessage("DELETE_TYPE_WITH_RELATIONS_CONFIRM", MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord();
            }
        });
    }

    deleteSelectedRecord(): void {
        let params: RskTypeRequestDTO = {
            "type":         this.domain.currentSelectedRecord.type,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.rskTypeService.deleteRskType(params).subscribe(data => {
            if (data.message) {
                this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid(): void {
        let index = this.domain.rskTypeGridData.findIndex(row => row.type == this.domain.currentSelectedRecord.type && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
        if (index != -1) {
            this.domain.rskTypeGridData.splice(index, 1);
        }
        if (this.domain.rskTypeGridResults.length > 0) {
            this.domain.rskTypeGridResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.rskTypeGridResults[this.domain.currentRecordIndex]);
            this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);

            this.domain.clearFlags();
            this.domain.dispatchEvent('RSK_TYPE_RECORD_DELETED');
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
        let params: RskTypeSaveOrUpdateRequestDTO = {
            "rskType":           lodash.cloneDeep(this.domain.currentSelectedRecord),
            "isNew":             this.domain.newRecord,
            "useHistory":        this.useHistory,
            "isCommentsUpdated": this.domain.isCommentsUpdated,
            "comments":          this.domain.comments
        };

        if (this.validateRskType(params.rskType)) {
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
                this.rskTypeService.saveOrUpdateRskType(params).subscribe(data => {
                    if (data.message == "DUPLICATE_RSK_TYPE_USE_HISTORY") {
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
                    } else {
                        this.useHistory = null;
                        data.rskType.dateModified = dateToFrmtDateDetailed(data.rskType.dateModified);
                        this.updateRskTypeGridData(data.rskType, true);
                    }
                });
            });
        }
    }

    validateRskType(rskType: RskType): boolean {
        if (isNullOrEmpty(rskType.type)) {
            this.showMessage("ENTER_RSK_TYPE", MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    updateRskTypeGridData(rskTypeRecord: RskType, afterRecordSaved: boolean): void {
        if (this.domain.newRecord == true) {
            this.domain.rskTypeGridData.push(rskTypeRecord);
            this.domain.rskTypeGridResults.push(rskTypeRecord);
            this.domain.currentRecordIndex = this.domain.rskTypeGridResults.length - 1;
        } else {
            let index = this.domain.rskTypeGridData.findIndex(row => row.type == rskTypeRecord.type && row.businessUnit == rskTypeRecord.businessUnit);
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
            this.setRecord(this.domain.currentSelectedRecordOriginalData);
        });
    }

    toggleHistory(): void {
        if (!this.domain.showHistory) {
            if (this.domain.currentSelectedRecord) {
                let params: RskTypeRequestDTO = {
                    "type":         this.domain.currentSelectedRecord.type,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.rskTypeService.getRskTypeHistList(params).subscribe(data => {
                    if (data.message) {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;

                        this.domain.savedCurrentRecordIndex = this.domain.currentRecordIndex;
                        this.domain.savedCurrentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.savedRskTypeGridData = lodash.cloneDeep(this.domain.rskTypeGridData);
                        this.domain.savedRskTypeGridResults = lodash.cloneDeep(this.domain.rskTypeGridResults);
                        this.domain.savedIsScreenReadOnly = lodash.cloneDeep(this.domain.isScreenReadOnly);
                        this.domain.savedGridSettings = lodash.cloneDeep(this.domain.gridSettings);

                        let rskTypeList: RskType[] = [];
                        data.rskTypeHistList.forEach(rskTypeHist => {
                            let rskType = this.domain.getNewRecord(this.userData);
                            copyProperties(rskTypeHist, rskType);
                            dateToFrmtDateDetailed(rskType.dateModified);
                            rskTypeList.push(rskType);
                        });
                        
                        this.domain.rskTypeGridData = lodash.cloneDeep(rskTypeList);
                        this.domain.rskTypeGridResults = lodash.cloneDeep(rskTypeList);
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
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.rskTypeGridData = this.domain.savedRskTypeGridData;
            this.domain.rskTypeGridResults = this.domain.savedRskTypeGridResults;
            this.domain.isScreenReadOnly = this.domain.savedIsScreenReadOnly;
            this.domain.gridSettings = this.domain.savedGridSettings;
            this.navigateToListTab();
            this.domain.dispatchEvent('RSK_SHOW_HISTORY_CHANGED');
        }
    }
}
