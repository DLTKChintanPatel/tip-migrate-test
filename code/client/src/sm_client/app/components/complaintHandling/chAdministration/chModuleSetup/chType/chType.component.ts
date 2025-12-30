'use strict';
import { ChTypeCommonController } from './chTypeCommon.controller';
import { ChTypeService } from './chType.service';
import { ChTypeDomain } from './chType.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { ChType } from 'src/sm_client/app/common/dataservice/domain/ChType.model';
import { ChTypeSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeSaveUpdateRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { ChTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeListRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

@Component({
    selector: 'ch-type',
    templateUrl: './chType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class ChTypeComponent extends ChTypeCommonController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    goingToStateParam: StateTransitionInfo["goingToStateParams"];
    hasSavedAttachmentBars: boolean;
    
    @ViewChild("commentsAttachment") commentsAttachmentBarComponent: TipAttachmentBarComponent;
    
    constructor(public chTypeService: ChTypeService, public domain: ChTypeDomain, public tipSharedService: TipSharedService, router: Router) {
        super('chType', domain, tipSharedService, router);
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();

        this.hasSavedAttachmentBars = false;
        this.domain.allAttachmentBarComponents = [];
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/chtype")) {
            this.domain.clear();
        }

        this.setAccess();
        this.activate();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    setRecord(record: ChType): void {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.dispatchEvent('CH_TYPE_RECORD_CHANGED');
        this.domain.dispatchEvent('CH_TYPE_RECORD_CHANGED_CHILD');
    }

    disableNext(): boolean {
        return this.domain.recordEdited || this.domain.relationDataEdited || !this.domain.chTypeGridData.length || this.domain.currentRecordIndex == this.domain.chTypeGridData.length - 1;
    }

    disablePrev(): boolean {
        return this.domain.recordEdited || this.domain.relationDataEdited || !this.domain.chTypeGridData.length || !this.domain.currentRecordIndex;
    }

    disableAdd(): boolean {
        return this.domain.recordEdited || this.domain.relationDataEdited || !(this.userData.menuAccessMap.CHfrmChType506 && this.userData.menuAccessMap.CHfrmChType506.accessType == 'E') || this.domain.showHistory;
    }

    disableDelete(): boolean {
        return this.domain.recordEdited || this.domain.relationDataEdited || this.domain.isScreenReadOnly || this.domain.showHistory;
    }

    disableSaveOrCancel(): boolean {
        return !this.domain.recordEdited || this.domain.isScreenReadOnly || this.domain.showHistory;
    }

    prevRecord(): void {
        if (lodash.size(this.domain.chTypeGridData) > 0 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.chTypeGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord(): void {
        if (lodash.size(this.domain.chTypeGridData) > 0 && this.domain.currentRecordIndex < this.domain.chTypeGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.chTypeGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord(): void {
        if (lodash.size(this.domain.chTypeGridData) > 0) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.chTypeGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord(): void {
        if (lodash.size(this.domain.chTypeGridData) > 0) {
            this.domain.currentRecordIndex = this.domain.chTypeGridData.length - 1;
            this.setRecord(this.domain.chTypeGridData[this.domain.currentRecordIndex]);
        }
    }

    createNewChType(): void {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord = this.getNewCHType();
        this.domain.convertDataForUi(this.domain.currentSelectedRecord);
        this.setAccess();
        this.navToActivationTab();
    }

    openDeleteConfirmModal(): void {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord(): void {
        let params: ChTypeSaveUpdateRequestDTO = {
            "chType": this.domain.currentSelectedRecord,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.chTypeService.deleteChType(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid(): void {
        if (this.domain.chTypeGridData.length > 0) {
            let gridIndex: number = this.domain.chTypeGridData.findIndex(item => item.chTypePk === this.domain.currentSelectedRecord.chTypePk);
            if (gridIndex != -1) {
                this.domain.chTypeGridData.splice(gridIndex, 1);
                let originalIndex: number = this.domain.chTypeGridOriginalData.findIndex(item => item.chTypePk === this.domain.currentSelectedRecord.chTypePk);
                this.domain.chTypeGridOriginalData.splice(originalIndex, 1);
                this.domain.refreshMapSource();
                if (this.domain.chTypeGridData.length > 0) {
                    if (this.domain.chTypeGridData.length == gridIndex) {
                        gridIndex--;
                    }
                    this.domain.currentRecordIndex = gridIndex;
                    this.setRecord(this.domain.chTypeGridData[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    makeFieldsUpperCase(): void { // FIXME: check if this function is necessary anymore after using TipAttributeDirectivesModule
        // this.domain.currentSelectedRecord.chType = this.domain.currentSelectedRecord.chType.toUpperCase();
    }

    saveAllChanges(): void {
        this.makeFieldsUpperCase();
        let languageUpdatePromise = Promise.resolve(this.domain.recordEdited);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (this.domain.recordEdited) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveChanges());
        }
    }

    saveChanges(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.convertDataForServer(this.domain.currentSelectedRecord);
            let params: ChTypeSaveUpdateRequestDTO = {
                "chType": this.domain.currentSelectedRecord,
                "businessUnit": this.userData.businessUnit,
                "memoText": this.domain.currentSelectedRecord.memoText,
                "memoTextEdited": this.domain.memoTextEdited,
            };
            if (params.chType.chType && params.chType.chType != '') {
                if ((!params.chType.dfltApprGrpWe && params.chType.dfltApprGrpWeCc) ||
                    (!params.chType.dfltApprGrpWca && params.chType.dfltApprGrpWcaCc) ||
                    (!params.chType.dfltApprGrpWcl && params.chType.dfltApprGrpWclCc)) {
                    this.messageDialogBoxService.show(this.getVariMessage('CANNOT_ENTER_A_C_EMAIL_RECIPIENT_FOR_AUTO_ASSIGNING_WITHOUT_ALSO_HAVING_A_PRIMARY_ASSIGNEE'), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.saveUpdateChType(params);
                }
            } else {
                this.messageDialogBoxService.show("ENTER_CH_TYPE", MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    saveUpdateChType(params: ChTypeSaveUpdateRequestDTO): void {
        this.chTypeService.saveUpdateChType(params).subscribe(data => {
            if (data.message) {
                if (data.message == "CH_HISTORY_RECORD_ACTIVATION_CONFIRMATION") {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            let paramsToReactivate: ChTypeSaveUpdateRequestDTO = {
                                "chType": this.domain.currentSelectedRecord,
                                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                                "histReactivate": true
                            };
                            this.saveUpdateChType(paramsToReactivate);
                        } else if (response == MESSAGE_DIALOG_BOX.NO) {
                            let paramsToReactivate: ChTypeSaveUpdateRequestDTO = {
                                "chType": this.domain.currentSelectedRecord,
                                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                                "histReactivate": true,
                                "useDefaultForReactivate": true
                            };
                            this.saveUpdateChType(paramsToReactivate);
                        }
                    });
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.domain.currentSelectedRecordOriginalData = data.chType;
                this.domain.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                this.updateDmWhereUsedList();
                this.domain.updateChTypeGridData();
                this.domain.clearFlags();
                this.domain.setCustomerTypeDetails();
                this.domain.memoTextEdited = false;
                this.domain.dispatchEvent("CH_TYPE_RECORD_CHANGED");
                this.domain.dispatchEvent("SAVE_CONFIGURATION");
            }
        });
    }

    cancelChanges(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if(this.domain.currentSelectedRecordOriginalData) {
                let rowIndex = this.domain.chTypeGridOriginalData.findIndex(chType => chType.chTypePk == this.domain.currentSelectedRecordOriginalData.chTypePk);
                if(rowIndex > -1) {
                    this.domain.chTypeGridOriginalData[rowIndex] = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                }
                rowIndex = this.domain.chTypeGridData.findIndex(chType => chType.chTypePk == this.domain.currentSelectedRecordOriginalData.chTypePk);
                if(rowIndex > -1) {
                    this.domain.chTypeGridData[rowIndex] = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                }
            }
            this.domain.currentSelectedRecord = !lodash.isEmpty(this.domain.currentSelectedRecordOriginalData) ? lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData) : this.getNewCHType();
            this.setAccess();
            this.domain.clearFlags();
            this.domain.localizationService.cancelChanges();
            this.domain.dispatchEvent('CANCEL_CH_TYPE_CHANGES');
        });
    }

    getNewCHType(): ChType {
        return {
            "activateParallelEmails": "F",
            "activateWa": "F",
            "activateWc": "F",
            "activateWca": "F",
            "activateWcl": "F",
            "activateWe": "F",
            "allowPopupPrinting": "T",
            "allowPortalViewWoCause": "F",
            "alwEditWoRevPopup": "F",
            "alwRvrsFromCls": "F",
            "alwVdFromCls": "T",
            "alwVdFromNew": "T",
            "alwVdFromWa": "T",
            "alwVdFromWc": "T",
            "alwVdFromWca": "T",
            "alwVdFromWcl": "T",
            "alwVdFromWe": "T",
            "attachmentGrp": 0,
            "autoAssignAuthorWa": "F",
            "autoAssignAuthorWc": "F",
            "autoAssignAuthorWca": "F",
            "autoAssignAuthorWcl": "F",
            "autoAssignAuthorWe": "F",
            "businessUnit": this.userData.businessUnit,
            "chShowCaDesc": "F",
            "chShowCcDesc": "F",
            "chType": null,
            "chTypePk": null,
            "chTypeKey": null,
            "combineWpWcTabs": "F",
            "commentsMtsn": 0,
            "complaintValidate": "O",
            "contractValidate": "O",
            "customerQarNumValidate": "O",
            "customerTypeValidate": "O",
            "customerValidate": "O",
            "deviceRelValidate": "O",
            "deviceRelValidate2": "O",
            "deviceRelValidate3": "O",
            "deviceSiteLocValidate": "O",
            "deviceTypeValidate": "O",
            "dfltApprGrpWc": null,
            "dfltApprGrpWcCc": null,
            "dfltApprGrpWca": null,
            "dfltApprGrpWcaCc": null,
            "dfltApprGrpWcl": null,
            "dfltApprGrpWclCc": null,
            "dfltApprGrpWe": null,
            "dfltApprGrpWeCc": null,
            "dfltChLotQty": null,
            "dfltChQtyCh": null,
            "dfltCustomerType": null,
            "dfltDeviceSiteLoc": null,
            "dfltDeviceType": null,
            "dfltEventLocation": null,
            "dfltLotNumber": null,
            "dfltManufactureSite": null,
            "dfltProductModelNum": null,
            "dfltSourceCode": null,
            "elapsedTimeIndValidate": "O",
            "environmentCodeValidate": "O",
            "escNotifyNew": null,
            "escNotifyWa": null,
            "escNotifyWc": null,
            "escNotifyWca": null,
            "escNotifyWcl": null,
            "escNotifyWe": null,
            "escOverdueNew": null,
            "escOverdueWa": null,
            "escOverdueWc": null,
            "escOverdueWca": null,
            "escOverdueWcl": null,
            "escOverdueWe": null,
            "eventLocationValidate": "O",
            "fillCaWca": "F",
            "fillCcWca": "F",
            "forceChSummary": "F",
            "forceCostWorkType": "F",
            "forceLotQty": "F",
            "forceReassignComment": "F",
            "forceReverseComment": "F",
            "frcCmpltCaPop": "F",
            "frcCmpltClsPop": "F",
            "frcCmpltCompPop": "F",
            "frcCmpltEvalPop": "F",
            "frcCmpltIdentPop": "F",
            "frcDsplyCaPop": "F",
            "frcDsplyClsPop": "F",
            "frcDsplyCompPop": "F",
            "frcDsplyEvalPop": "F",
            "frcDsplyIdentPop": "F",
            "institutionValidate": "O",
            "invoiceDocNumValidate": "O",
            "locationValidate": "O",
            "lockWorkSupervisorFld": "F",
            "lotCodeValidate": "O",
            "lotNumberValidate": "O",
            "manPartNumValidate": "O",
            "manSiteValidate": "O",
            "modelNumberValidate": "O",
            "ncType": null,
            "otherValidate": "O",
            "patientRelValidate": "O",
            "patientRelValidate2": "O",
            "patientRelValidate3": "O",
            "pnValidate": "O",
            "printCaPop": "F",
            "printClsPop": "F",
            "printCompPop": "F",
            "printEvalPop": "F",
            "printIdentPop": "F",
            "productGroupValidate": "O",
            "productSubGroupValidate": "O",
            "programValidate": "O",
            "projectValidate": "O",
            "pventClsWOpnCa": "F",
            "pventClsWOpnNc": "F",
            "quantityShippedValidate": "O",
            "reasCmntPrmpt": "F",
            "reqComplaintQuantity": "F",
            "reqCustQarNumber": "F",
            "reqCustomerNotified": "F",
            "reqDefectCode": "F",
            "reqDeviceType": "F",
            "reqEventDescription": "N",
            "reqInstitution": "F",
            "reqLotCode": "F",
            "reqModelNumber": "F",
            "reqNcIfValid": "F",
            "reqRmaNumber": "F",
            "reqValue": "F",
            "resetEscIfReassign": "T",
            "restrictCls": "F",
            "rmaNumberValidate": "O",
            "rstatus": "A",
            "rvrsCmntPrmpt": "F",
            "salesOrderLineitemValidate": "O",
            "salesOrderNumValidate": "O",
            "sourceValidate": "O",
            "supplierPartValidate": "O",
            "typeAdmin": null,
            "typeCaPopup": 0,
            "typeClsPopup": 0,
            "typeCompPopup": 0,
            "typeDesc": null,
            "typeEvalPopup": 0,
            "typeIdentPopup": 0,
            "typeOrder": null,
            "typeSpecTitle": null,
            "useCauseToTypeRel": "F",
            "useComplaintToTypeRel": "F",
            "useCustomerToPartRel": "F",
            "useDeviceToTypeRel": "F",
            "useSourceToTypeRel": "F",
            "useTypeToCaTypeRel": "F",
            "useTypeToProdGrpRel": "F",
            "useTypeToProdSubgrpRel": "F",
            "useTypeToProgramRel": "F",
            "usingCaTrace": "F",
            "usingNcTrace": "F",
            "validateFracasIdentifier": "O",
            "valueValidate": "O",
            "woValidate": "O",
            "workSupervisorValidate": "O",
            "chTypeExt": {
                "useEmailForCh": 'T',
                "notiTempltWarnUser": 'Default CH Escalation Template',
                "notiTempltEscalation": 'Default CH Escalation Template',
                "notiTempltReassigned": 'Default CH Notification Template',
            }
        };
    }

    toggleHistory(): void {
        if (!this.domain.showHistory) {
            if (this.domain.currentSelectedRecord) {
                let params: ChTypeListRequestDTO = {
                    "chType": this.domain.currentSelectedRecord.chType,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.chTypeService.getChTypeHistory(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.showHistory = true;
                        this.domain.savedCurrentRecordIndex = this.domain.chTypeGridOriginalData.findIndex(chType => chType.chTypePk == this.domain.currentSelectedRecord.chTypePk)
                        this.domain.savedCurrentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.savedChTypeGridOriginalData = lodash.cloneDeep(this.domain.chTypeGridOriginalData);
                        this.domain.savedChTypeGridData = lodash.cloneDeep(this.domain.chTypeGridOriginalData);
                        this.domain.savedChTypeFilterValue = lodash.cloneDeep(this.domain.chTypeFilterValue);
                        this.domain.savedIsScreenReadOnly = lodash.cloneDeep(this.domain.isScreenReadOnly);
                        let dateModifiedData = data.chTypeList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.chTypeGridOriginalData = lodash.cloneDeep(dateModifiedData);
                        this.domain.chTypeGridData = lodash.cloneDeep(dateModifiedData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.chTypeGridData[0];
                        this.domain.chTypeFilterValue = "";
                        this.domain.isScreenReadOnly = true;
                        this.domain.dispatchEvent('CH_SHOW_HISTORY_CHANGED');
                    }
                });
            }
        } else {
            this.domain.showHistory = false;
            this.domain.currentRecordIndex = this.domain.savedCurrentRecordIndex;
            this.domain.currentSelectedRecord = this.domain.savedCurrentSelectedRecord;
            this.domain.chTypeGridOriginalData = this.domain.savedChTypeGridOriginalData;
            this.domain.chTypeGridData = this.domain.savedChTypeGridData;
            this.domain.chTypeFilterValue = this.domain.savedChTypeFilterValue;
            this.domain.isScreenReadOnly = this.domain.savedIsScreenReadOnly;
            this.domain.dispatchEvent('CH_SHOW_HISTORY_CHANGED');
        }
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            const firstAttachment = this.domain.allAttachmentBarComponents[0];
            const currentSettings = firstAttachment.settings();
            this.domain.attachmentSettings = {
                ...currentSettings,
                prevAttachGrp: currentSettings.attachmentGrp,
                attachmentGrp: this.domain.currentSelectedRecord.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(this.domain.currentSelectedRecord.chType, null,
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

    checkShouldPreventStateChange(transitionInfo: StateTransitionInfo): boolean {
        let shouldPreventStateChange: boolean = false;
        let goingToState: string = transitionInfo.goingToState;
        let relationTabList = ['chTypeRelApprovalGroup', 'chTypeRelCaType', 'chTypeRelCauseCode', 'chTypeRelComplaintCode', 'chTypeRelProcessReportType',
            'chTypeRelProductGroup', 'chTypeRelProductSubGroup', 'chTypeRelProgramCode', 'chTypeRelSourceCode'];
        let chTypeTabListWithoutListAndUiConfigTab = ['chActivation', 'chForceCodeUsage', 'chGeneralCodeUsage', 'chDefaults',
            'chTypeEscalation', 'chIntegration', 'chTypeComments', 'chVoidRevisionReassignment'];
        let allowedState = ['/app/chtype/chactivation', '/app/chtype/chcodeusage/chforcecodeusage',
            '/app/chtype/chcodeusage/chgeneralcodeusage', '/app/chtype/chdefaults', '/app/chtype/chtypeescalation',
            '/app/chtype/chintegration', '/app/chtype/chtypecomments', '/app/chtype/chvoidrevisionreassignment'];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (chTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        } else if (this.domain.recordEdited && (!goingToState.startsWith('/app/chtype/chtypeuiconfig') && !allowedState.includes(goingToState))) {
            shouldPreventStateChange = true;
        }
        return shouldPreventStateChange;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                {
                    super.cleanup();
                    // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                    let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo);
                    this.goingToStateParam = transitionInfo.goingToStateParams;
                    if (shouldPreventStateChange) {
                        // event.preventDefault();
                        // TODO: -> raihan : discussion with mahbub vai
                        if (!this.domain.saveDataWarningModalActive) {
                            this.domain.saveDataWarningModalActive = true;
                            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), MESSAGE_DIALOG_BOX.OK)
                                .then(() => this.domain.saveDataWarningModalActive = false);
                        }
                        doLogout = false;
                    } else {
                        let stateGoingTo: string = transitionInfo.goingToState;
                        if (!this.hasSavedAttachmentBars) {
                            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                                this.hasSavedAttachmentBars = true;
                                this.navigate([stateGoingTo], this.goingToStateParam );
                            });
                        }
                    }
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
            default: {
                break;
            }
        }
        return doLogout;
    }
}

export { ChTypeComponent as ChType };
