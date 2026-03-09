import { Router, RouterModule } from '@angular/router';
'use strict';
import * as lodash from 'lodash';
import { FmeTypeDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTypeDeleteRequestDTO.model';
import { FmeTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTypeRequestDTO.model';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FmeTypeService } from './fmeType.service';
import { TipSharedService } from './../../../../../sharedTools/tipSharedService.service';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { FmeTypeDomain } from './fmeType.domain';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { FmeTypeSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTypeSaveOrUpdateRequestDTO.model';
import { FmeTypeCommonController } from './fmeTypeCommon.controller';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { FmeType } from 'src/sm_client/app/common/dataservice/domain/fmeType.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

@Component({
    selector: 'fme-type',
    templateUrl: './fmeType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class FmeTypeComponent extends FmeTypeCommonController implements OnInit, OnDestroy {
    warningYesNoMessage: string;

    constructor(public domain: FmeTypeDomain, public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService, router: Router) {
        super("fmeType", domain, tipSharedService, fmeTypeService, router);
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/fmetype")) {
            this.domain.clear();
        }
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
        this.navigate(['/app/fmetype/fmetypeactivation']).then(success => {
            if (success) {
                this.domain.newRecord = true;
                this.domain.recordEdited = true;
                this.domain.saveDataDisable = false;
                this.domain.isScreenReadOnly = false;
                this.domain.currentSelectedRecord = this.getNewFmeType();
            }
        });
    }

    openDeleteConfirmModal() {
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("DELETE_TYPE_WITH_RELATIONS_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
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
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('NON_CLS_NON_VD_FME_RECORDS_BELONG_TO_FME_TYPE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                        if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.deleteSelectedRecord(true);
                        }
                    });
                } else {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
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
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('FME_TYPE_ALREADY_EXISTS_IN_HISTORY'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.useRecordFromHistory();
                                } else {
                                    this.reuseNameFromHistory();
                                }
                            });
                        } else {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        this.record = lodash.cloneDeep(data.fmeType);
                        this.record.dateModified = dateToFrmtDateDetailed(data.fmeType.dateModified);
                        this.domain.currentSelectedRecordOriginalData = this.record;
                        this.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                        this.updateDmWhereUsedList();
                        this.updateFmeTypeGridData(forceAdd);
                        this.domain.clearFlags();
                        this.setScreenReadOnly();
                        this.domain.dispatchEvent("FME_TYPE_RECORD_CHANGED", true);
                    }
                });
            } else {
                this.tipSharedService.messageDialogBoxService.show("ENTER_FME_TYPE", this.enums.MESSAGE_DIALOG_BOX.OK);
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
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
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
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
            "fmeStyle":                  "DFMEA",
            "typeOrder":                 null,
            "autoAssignAuthorWa":        false,
            "autoAssignAuthorWcl":       false,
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
            "notiTempltAssigned":        'Default FME Task Plan Template',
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
            "lockCustomerName":          false,
            "poNumberValidate":          'O',
            "snValidate":                'O',
            "pnValidate":                'O',
            "contractValidate":          'O',
            "projectValidate":           'O',
            "customerNumberValidate":    'O',
            "programValidate":           'O',
            "ownerValidate":             'O',
            "customerNameValidate":      'O',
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
            "usingCaTrace":              'F',
            "requireCommentOnDateExtended": 'F'
        };
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            const firstAttachment = this.domain.allAttachmentBarComponents[0];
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
}// Missing CommonModule export
