'use strict';
import * as lodash from 'lodash';
import { Router } from '@angular/router';
import BaseComponentController from '../baseComponent.controller';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { ReceivingMaintenanceService } from './riMaintenance.service';
import { RiMaintenanceDomain } from './riMaintenance.domain';
import { dateToFrmtDate, dateToFrmtDateDetailed } from '../../utils/dateUtils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../utils/dxUtils/dxHtmlUtils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { RiPoLineItem } from 'src/sm_client/app/common/dataservice/domain/riPoLineItem.model';
import { RiClauseDTO } from 'src/sm_client/app/common/dataservice/dto/riClauseDTO.model';
import { RiTransactDTO } from 'src/sm_client/app/common/dataservice/dto/riTransactDTO.model';
import { getCustomerName } from '../../utils/customerUtils';
import { isNullOrEmptyString, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from '../../utils/observableUtils';
import { map } from 'rxjs/operators';
export class RiMaintenanceCommonController extends BaseComponentController {
    domain: RiMaintenanceDomain;
    saveFunction:Function;
    transactList:RiTransactDTO[];
    userAcceptedWarnings:string[];
    keyDataGridContainer:string;
    riMaintenanceService: ReceivingMaintenanceService;
    validData:boolean;
    confirmMessage:string;
    previewCriteriaFields:any;
    keyDataGridData: any[];
    keyDataModified: boolean;
    keyDataModifiedRow:any;
    keyDataSavedRow:any;
    currentSelectedKeyData:any;
    currentSelectedKeyDataIndex:number;
    keyDataOriginalData:any;
    keyDataCurrentData:any;
    keyDataGridConfig:TipGridConfig<any>;
    riMaintenanceModifyKeyResultRowData:any;
    currentKeyDataResults:any[];
    clauseIdNotesText:any;
    riPoLineItem:RiPoLineItem;
    poLineHeaderText:any;
    poLineText:any;
    disableAttachSettings:any;
    clauseList:RiClauseDTO[];
    fromKeyData:boolean;
    purchasingDetailsConfig:TipGridConfig<any>;
    RIPurchasingDetailsGridContainer:string;
   
    constructor(name, public receivingInspectionService: ReceivingMaintenanceService, public riMaintenanceDomain: RiMaintenanceDomain, public tipSharedService: TipSharedService, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, riMaintenanceDomain, tipSharedService, router);
        this.domain= riMaintenanceDomain;
        this.riMaintenanceService= receivingInspectionService;
        this.currentKeyDataResults =  [];
    }

    activate() {
        super.activate();
    }

    showPreviewCriteria() {
        return !this.objectIsEmpty(this.domain.currentSelectedRI);
    }

    cancelChanges() {
  
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            this.domain.cancelChanges();
            this.domain.dispatchEvent('CANCEL_RI_MAINTENANCE_CHANGES');
        });
    }

    saveChanges() {
       
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponent).then(() => {
            if (this.domain.isIdentificationTabEdited || this.domain.isDateDetailTabEdited || this.domain.isTraceableCodesTabEdited) {
                let params =lodash.cloneDeep(this.domain.modifiedRiIdentRec);
                if (params.deliveryDateDetail) {
                    for (let deliveryDateDetail of params.deliveryDateDetail) {
                        // converted scheduleDate and dateOrgPromised values into Date objects to prevent exceptipn because of invalid dates.
                        if (deliveryDateDetail.scheduleDate != null && !(deliveryDateDetail.scheduleDate instanceof Date)) {
                            deliveryDateDetail.scheduleDate = new Date(deliveryDateDetail.scheduleDate);
                        }
                        if (deliveryDateDetail.dateOrgPromised != null && !(deliveryDateDetail.dateOrgPromised instanceof Date)) {
                            deliveryDateDetail.dateOrgPromised = new Date(deliveryDateDetail.dateOrgPromised);
                        }
                        deliveryDateDetail.scheduleDate = deliveryDateDetail.scheduleDate ? dateToFrmtDate(deliveryDateDetail.scheduleDate) : null;
                        deliveryDateDetail.dateOrgPromised = deliveryDateDetail.dateOrgPromised ? dateToFrmtDate(deliveryDateDetail.dateOrgPromised) : null;
                    }
                }
                if (this.domain.riSetup.forceRiMaintCmnts == "T" && (!params.riRecord.riComment || (params.riRecord.riComment == this.domain.riCommentOld))) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            this.focusIdentificationField('riComment');
                        }, 100);
                    });
                    return;
                }
                if (params.riRecord.riComment !== this.domain.riCommentOld) {
                    console.log(`params.riRecord.riComment: ${params.riRecord.riComment}`);
                    params.riRecord.isTextRevised = 'T';
                    params.auditCommentsText = params.riRecord.riComment;
                } else {
                    params.riRecord.isTextRevised = 'F';
                    params.auditCommentsText = null;
                }
                params.riRecord.traceFromHost = null;
                if (params.trace.serialFromHost) {
                    params.riRecord.traceFromHost = 'SERIAL';
                }
                if (params.trace.lotFromHost) {
                    params.riRecord.traceFromHost = params.riRecord.traceFromHost ? params.riRecord.traceFromHost + ',LOT' : 'LOT';
                }
                if (params.trace.dateFromHost) {
                    params.riRecord.traceFromHost = params.riRecord.traceFromHost ? params.riRecord.traceFromHost + ',DATE' : 'DATE';
                }
                if (params.trace.heatFromHost) {
                    params.riRecord.traceFromHost = params.riRecord.traceFromHost ? params.riRecord.traceFromHost + ',HEAT' : 'HEAT';
                }
                if (params.trace.traceFromHost) {
                    params.riRecord.traceFromHost = params.riRecord.traceFromHost ? params.riRecord.traceFromHost + ',TRACE' : 'TRACE';
                }
                if (params.trace.systemLotFromHost) {
                    params.riRecord.traceFromHost = params.riRecord.traceFromHost ? params.riRecord.traceFromHost + ',SYSTEM' : 'SYSTEM';
                }
                delete params.riRecord.riComment;
                delete params.trace;
                this.domain.suffixFocusId = '';
                this.saveFunction = this.saveChanges;
                params.riRecord.dateRec = dateToFrmtDateDetailed(params.riRecord.dateRec);
                params.riRecord.dateInsp = dateToFrmtDateDetailed(params.riRecord.dateInsp);
                params.riRecord.dateCompleted = dateToFrmtDateDetailed(params.riRecord.dateCompleted);
                params.riRecord.dueDate = dateToFrmtDateDetailed(params.riRecord.dueDate);
                params.riRecord.srcDateInserted = dateToFrmtDateDetailed(params.riRecord.srcDateInserted);
                params.riRecord.dateSourceInspDue = dateToFrmtDateDetailed(params.riRecord.dateSourceInspDue);
                params.riRecord.dateCreated = dateToFrmtDateDetailed(params.riRecord.dateCreated);
                params.calculatedShelfLifeExpirationDate = dateToFrmtDateDetailed(params.calculatedShelfLifeExpirationDate);
                params.fromRiMaint = true;
                if (params.riRecord.risn) {
                    this.riMaintenanceService.updateRiIdentificationRecord(params).subscribe(data => {
                        if (data.message) {
                            this.handleSaveError(data);
                        } else {
                            this.domain.recordNew = false;
                            this.domain.clearTabs();
                            this.domain.isRecordSaving = true;
                            this.initializeRiRecordWithData( data );
                            // Emit event to trigger custom element saving
                            this.domain.dispatchEvent("RI_MAINTENANCE_RECORD_SAVED");
                        }
                    });
                } else {
                    params.riRecord.dateRec = !params.riRecord.dateRec ? dateToFrmtDate(new Date()) : params.riRecord.dateRec;
                    params.riRecord.dueDate = !params.riRecord.dueDate ? dateToFrmtDate(new Date()) : params.riRecord.dueDate;
                    this.riMaintenanceService.createRiIdentificationRecord(params).subscribe(data => {
                        if (data.message) {
                            this.handleSaveError(data);
                        } else {
                            this.domain.recordNew = false;
                            this.domain.clearTabs();
                            this.domain.isRecordSaving = true;
                            this.initializeRiRecordWithData( data );
                            if (this.objectIsEmpty(this.domain.currentSelectedRI)) {
                                this.domain.currentSelectedRI = data.riRecord;
                            }
                            // Emit event to trigger custom element saving
                            this.domain.dispatchEvent("RI_MAINTENANCE_RECORD_SAVED");
                        }
                    });
                }
            }
        });
    }
    
    getSiteCode(supplier) {
        if (this.userData.restrictSupplier) {
            let siteCodeList = [];
            for (var i in this.userData.supplierSiteCodeMap[supplier]) {
                siteCodeList.push(this.userData.supplierSiteCodeMap[supplier][i]);
            }
            siteCodeList.sort();
            return siteCodeList;
        }
        return [];
    }

    deleteRecord () {
        this.tipSharedService.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                const spcCheckParams = {
                    businessUnit: this.userData.businessUnit,
                    modLinkSn: this.domain.currentSelectedRI.risn,
                    modLinkFrom: 'RI'
                };
                firstValueFrom(this.angularDataService.checkSpcSessionLink(spcCheckParams).pipe(map(r => r.body))).then(spcCheck => {
                    if (!spcCheck.hasSpcSession || spcCheck.spcParam === 'N') {
                        this.doDeleteOrReactivateRecord(false, false);
                    } else if (spcCheck.spcParam === 'M') {
                        const msg = this.lang().SPC_SESSION_EXISTS_RI_DELETE_CONFIRM || 'An SPC session exists for this RI record. Do you want to delete the SPC session as well?';
                        this.tipSharedService.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(spcResult => {
                            this.doDeleteOrReactivateRecord(false, spcResult == this.enums.MESSAGE_DIALOG_BOX.YES);
                        });
                    } else if (spcCheck.spcParam === 'P') {
                        const msg = this.lang().SPC_SESSION_EXISTS_RI_DELETE_PREVENT || 'An SPC session exists for this RI record. Click OK to delete the RI record and the SPC session, or Cancel to abort.';
                        this.tipSharedService.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(spcResult => {
                            if (spcResult == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                this.doDeleteOrReactivateRecord(false, true);
                            }
                        });
                    }
                });
            }
        });
    }

    valueChanged() {
        this.domain.recordIsEdited = true;
    }

    saveRITransactList(serialOnly = false, deleteMissing = true) {
        return new Promise((resolve, reject) => {
            let params = {
                "serialOnly":           !!serialOnly,
                "businessUnit":         this.domain.modifiedRiIdentRec.riRecord.businessUnit,
                "risn":                 this.domain.modifiedRiIdentRec.riRecord.risn,
                "transactList":         this.transactList,
                "userAcceptedWarnings": this.userAcceptedWarnings ? this.userAcceptedWarnings : [],
                "deleteMissing":        deleteMissing
            };
            this.riMaintenanceService.saveRITransactList(params).subscribe(data => {
                if (data.message) {
                    return this.handleTransactListValidation(data.message, serialOnly).then((res:any) => {
                        res.yes = true;
                        resolve(res);
                    }).catch(err => reject(err));
                } else {
                    this.fillArray(data.transactList, this.domain.modifiedRiIdentRec.transactList);
                    resolve(data);
                }
            });
        });
    }

    fillArray(src, dest) {
        dest.splice(0, dest.length, ...src);
    }

    handleTransactListValidation(message, serialOnly) {
        return new Promise((resolve, reject) => {
            let errors;
            let isJson = true;
            try {
                errors = JSON.parse(message);
            } catch (e) {
                isJson = false;
            }
            if (message.indexOf("exception") >= 0 || !isJson) {
                if (this.lang()[message]) {
                    this.warningMessage = this.lang()[message];
                } else {
                    this.warningMessage = message;
                }
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        reject(response);
                    }
                });
            } else {
                this.validData = true;
                this.domain.savedDataConfirmMsgs = [];
                this.userAcceptedWarnings = [];

                let str = "";
                let errorMsg = "";
                let ekey = "";
                let dkey = "";

                Object.keys(errors).forEach(key => {
                    let valType = errors[key][0];
                    if (valType == 'V' || valType == 'N') {
                        this.validData = false;
                        ekey = errors[key][1];
                        str = this.lang()[ekey];
                        dkey = key;
                        errorMsg += (str.replace("%1%", this.lang()[dkey]) + '\n');
                    } else {
                        ekey = errors[key][1];
                        let pair = [ key, ekey ];
                        
                        this.domain.savedDataConfirmMsgs.push(pair);
                    }
                });

                if (!this.validData) {
                    // If there are Errors, user cannot continue.
                    this.domain.savedDataConfirmMsgs = [];
                    this.warningMessage = errorMsg;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                            reject(response);
                        }
                    });
                } else {
                    // If there are Warnings, user must accept them to continue
                    if (this.domain.savedDataConfirmMsgs.length != 0) {
                        this.showNextTransactionWarningMessage(serialOnly).then(res => resolve(res)).catch(err => reject(err));
                    } else {
                        
                        resolve("");
                    }
                }
            }
        });
    }

    showNextTransactionWarningMessage(serialOnly) {
        return new Promise((resolve, reject) => {
            if (this.domain.savedDataConfirmMsgs.length) {
                let key = this.domain.savedDataConfirmMsgs[0][0];
                let ekey = this.domain.savedDataConfirmMsgs[0][1];
                let dkey = key;

                this.domain.focusId = key;
                let createWarningMessage = this.lang()[ekey];
                createWarningMessage = createWarningMessage.replace("%1%", this.lang()[dkey]);
                this.confirmMessage = createWarningMessage;
                this.tipSharedService.messageDialogBoxService.show(this.confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        reject(response);
                    } else {
                        this.userAcceptedWarnings.push(this.domain.focusId);
                        this.showNextTransactionWarningMessage(serialOnly).then(res => resolve(res)).catch(err => reject(err));
                    }
                });
            } else {
                //TODO: this function is not available
                this.saveFunction(serialOnly).then(res => resolve(res)).catch(err => reject(err));
            }
        });
    }

    reactivateSelectedRecord () {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().RECEIVING_INSPECTION);
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.doDeleteOrReactivateRecord(true);
            }
        });
    }

    doDeleteOrReactivateRecord (reactivate, deleteSpcSession?: boolean) {
        if (!this.domain.recordIsEdited && !this.domain.subrecordIsEdited) {
            let params = {
                "risn":             this.domain.currentSelectedRI.risn,
                "rStatus":          reactivate ? "A" : "I",
                "businessUnit":     this.userData.businessUnit,
                "deleteSpcSession": !!deleteSpcSession
            };
            this.riMaintenanceService.deleteOrReactivateRiRecord(params).subscribe(data => {
                if (data.message) {
                    let message = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message], this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let visibleIndex = this.domain.currentRiMaintenanceGridResults.indexOf(this.domain.currentSelectedRI);
                    let index = this.domain.riMaintenanceListData.indexOf(this.domain.currentSelectedRI);
                    if (index != -1) {
                        this.domain.riMaintenanceListData.splice(index, 1);
                        if (visibleIndex != -1) {
                            if (this.tipSharedService.stateInfoService.stateInfo.currentState.indexOf('list') == -1) {
                                this.domain.currentRiMaintenanceGridResults.splice(visibleIndex, 1);
                            }
                        } else {
                            visibleIndex = this.domain.currentRIIndex;
                        }
                        this.domain.dispatchEvent('RI_MAINTENANCE_RECORD_DELETED');
                        if (visibleIndex > 0) {
                            visibleIndex -= 1;
                            this.domain.currentRIIndex = visibleIndex;
                            this.setRecord(this.domain.currentRiMaintenanceGridResults[visibleIndex]);
                        } else if (visibleIndex == 0) {
                            this.setRecord(this.domain.currentRiMaintenanceGridResults[0]);
                        }
                    }
                }
            });
        }
    }

    setRecord (record) {
        this.domain.currentSelectedRI = record;
        this.initializeRiRecord();
    }

    initializeRiRecord(selectionChanged: boolean = false) {
        this.domain.isFieldsReadOnly = !this.domain.recordNew && (this.domain.isScreenReadOnly || (this.objectIsEmpty(this.domain.riIdentRec) && this.objectIsEmpty(this.domain.riIdentRec.riRecord)));
        this.domain.recordNew = false;
        let params:any = {};
        if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn) {
            params.risn = this.domain.currentSelectedRI.risn;
            params.businessUnit = this.userData.businessUnit;
            return new Promise((resolve, reject) => {
                this.riMaintenanceService.getRIIdent(params).subscribe(data => {
                    // TODO: Fix hlog usage - $log.info("getRIIdent results: ", data);
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                    
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage,this.enums.MESSAGE_DIALOG_BOX.OK )
                        reject([]);
                    } else {
                        let customerNamePromise = Promise.resolve("");
                        if(!isNullOrEmptyString(data.riRecord.customerNumber)) {
                            customerNamePromise = getCustomerName(data.riRecord.customerNumber, this.userData.businessUnit, this.angularDataService);
                        }
                        customerNamePromise.then((customerName) => {
                            data.riRecord.customerName = !isNullOrUndefined(customerName) ? customerName : null;
                            this.initializeRiRecordWithData(data, selectionChanged);
                            resolve([]);
                        });
                    }
                });
            });
        }
    }

    initializeRiRecordWithData(data, selectionChanged: boolean = false) {
        if (this.domain.riMaintenanceListData) {
            let index = this.domain.riMaintenanceListData.findIndex(element => element.risn === data.riRecord.risn);
            if (index >= 0) {
                lodash.merge(this.domain.riMaintenanceListData[index], data.riRecord);
                this.domain.currentSelectedRI = this.domain.riMaintenanceListData[index];
            }
        }
        data.riRecord.dateRec = data.riRecord.dateRec ? new Date(data.riRecord.dateRec) : null;
        data.riRecord.dateInsp = data.riRecord.dateInsp ? new Date(data.riRecord.dateInsp) : null;
        data.riRecord.dateCompleted = data.riRecord.dateCompleted ? new Date(data.riRecord.dateCompleted) : null;
        data.riRecord.dueDate = data.riRecord.dueDate ? new Date(data.riRecord.dueDate) : null;
        data.riRecord.srcDateInserted = data.riRecord.srcDateInserted ? new Date(data.riRecord.srcDateInserted) : null;
        data.riRecord.dateSourceInspDue = data.riRecord.dateSourceInspDue ? new Date(data.riRecord.dateSourceInspDue) : null;
        data.riRecord.dateCreated = data.riRecord.dateCreated ? new Date(data.riRecord.dateCreated) : null;

        data.trace = {
            "serialFromHost":    false,
            "lotFromHost":       false,
            "dateFromHost":      false,
            "heatFromHost":      false,
            "traceFromHost":     false,
            "systemLotFromHost": false,
            "defaultDateCode":   null,
            "defaultLotCode":    null,
            "defaultHeatCode":   null
        };

        if (data.riRecord.traceFromHost) {
            for (let part of data.riRecord.traceFromHost.split(',')) {
                if (part == 'SERIAL') {
                    data.trace.serialFromHost = true;
                } else if (part == 'LOT') {
                    data.trace.lotFromHost = true;
                } else if (part == 'DATE') {
                    data.trace.dateFromHost = true;
                } else if (part == 'HEAT') {
                    data.trace.heatFromHost = true;
                } else if (part == 'TRACE') {
                    data.trace.traceFromHost = true;
                } else if (part == 'SYSTEM') {
                    data.trace.systemLotFromHost = true;
                }
            }
        }
        this.domain.riIdentRec = data;
        if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
            this.domain.riIdentRec.calculatedShelfLifeExpirationDate = new Date(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
        }
        this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec);
        this.loadRiComment();
        if(!selectionChanged){
            this.domain.dispatchEvent('RI_MAINTENANCE_RECORD_CHANGED');
        }
    }

    loadRiComment() {
        let memoTextReqDto = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         this.domain.modifiedRiIdentRec.riRecord.auditCommentsMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            this.receivingInspectionService.getMemoText(memoTextReqDto)
                .subscribe(data => {
                    if (data && data.text !== null && data.text !== "") {
                        this.domain.modifiedRiIdentRec.riRecord.riComment = data.text;
                        this.domain.riCommentOld = data.text;
                    }
                });
        }
    }
    
    focusIdentificationField(id) {
        if (this.tipSharedService.stateInfoService.stateInfo.currentState == '/app/rimaintenance/rimaintenanceidentification') {
            setTimeout(() => {
                $(`#${id}`).focus();
            }, 100);
        } else {
            this.navigate(['/app/rimaintenance/rimaintenanceidentification'], { "focusId": id });
        }
    }

    focusDateDetailField(id) {
        if (this.tipSharedService.stateInfoService.stateInfo.currentState == '/app/rimaintenance/rimaintenancedatedetail') {
            setTimeout(() => {
                $(`#${id}`).focus();
            }, 100);
        } else {
            this.navigate(['/app/rimaintenance/rimaintenancedatedetail'], { "focusId": id });
        }
    }

    handleSaveError(data) {
        if (data.message == 'LOT_QUANTITY_CANNOT_BE_ZERO' || data.message == 'SUM_OF_QUANTITIES_MUST_EQUAL_LOT_QUANTITY') {
            this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusIdentificationField('lotQty');
            });
        } else if (data.message == 'PLEASE_ENTER_A_RECEIVER_NUMBER' || data.message == 'DUPLICATE_INSPECTION_RECORD') {
            this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusIdentificationField('receiverNum');
            });
        } else if (data.message == 'ENTER_VALID_PART_NUMBER') {
            this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusIdentificationField('partNumber');
            });
        } else if (data.message == 'SUPPLIER_CAN_NOT_BE_LEFT_BLANK') {
            this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusIdentificationField('supplier');
            });
        } else if (data.message == 'PLEASE_ENTER_A_DATE_RECEIVED_BEFORE_CONTINUING') {
            this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusDateDetailField('dateRec');
            });
        } else if (data.message == 'PLEASE_ENTER_A_DATE_MRP_NEEDED_BEFORE_CONTINUING') {
            this.tipSharedService.messageDialogBoxService.show(this.lang()[data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusDateDetailField('dueDate');
            });
        } else {
            this.handleValidationErrors(data.message);
        }
    }

    // Validation part

    handleValidationErrors(message) {
        let errors;
        let isJson = true;
        let self = this;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            if (this.lang()[message]) {
                this.warningMessage = this.lang()[message];
            } else {
                this.warningMessage = message;
            }
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataConfirmMsgs = [];
            this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    self.validData = false;
                    self.domain.drawRedBorderRiIdent[key] = true;
                    ekey = errors[key][1];
                    str = self.lang()[ekey];
                    dkey = self.domain.displayLabelID[key];
                    errorMsg += (str.replace("%1%", self.lang()[dkey]) + '\n');
                    if (self.domain.focusId == "") {
                        self.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    
                    self.domain.savedDataConfirmMsgs.push(pair);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataConfirmMsgs = [];
                this.warningMessage = errorMsg;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => this.warningClickOk());
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataConfirmMsgs.length !=0) {
                
                    ($(this.domain.riconfirmmodal.nativeElement) as any).modal('show');
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage() {
        if (this.domain.savedDataConfirmMsgs.length) {
            let key = this.domain.savedDataConfirmMsgs[0][0];
            let ekey = this.domain.savedDataConfirmMsgs[0][1];
            let dkey = this.domain.displayLabelID[key];

            this.domain.focusId = key;
            let createWarningMessage = this.lang()[ekey];
            createWarningMessage = createWarningMessage.replace("%1%", this.lang()[dkey]);
            this.confirmMessage = createWarningMessage;
        } else {
            ($(this.domain.riconfirmmodal.nativeElement) as any).modal('hide');
            this.domain.focusId = "";
            this.saveFunction();
        }
    }

    confirmModalClickYes() {
        var self = this;
        let index = this.domain.savedDataConfirmMsgs.findIndex(function (element) {
            return element[0] == self.domain.focusId;
        });

        if (index > -1) {
            this.domain.savedDataConfirmMsgs.splice(index, 1);
            this.domain.modifiedRiIdentRec.userAcceptedWarnings.push(this.domain.focusId);
        }
        this.showNextWarningMessage();
    }

    confirmModalClickNo() {
        this.doFocus();
    }

    warningClickOk() {
        this.doFocus();
    }

    doFocus() {
        if (this.domain.focusId) { //set focus for validation.
            setTimeout (() => {
                $(('#' + this.domain.focusId + this.domain.suffixFocusId)).focus();
                this.domain.focusId = "";
            }, 300);
        }
    }

    // Preview Criteria

    openPreviewCriteriaModal() {
        
        ($(this.domain.previewCriteriamodal.nativeElement) as any).modal('show');
        this.clearPreviewCriteriaFields();
        this.previewCriteriaFields.receiverNum = this.domain.currentSelectedRI.receiverNum;
    }

    clearPreviewCriteriaFields() {
        this.previewCriteriaFields = {};
    }

    previewCriteria() {
        let params =lodash.cloneDeep(this.previewCriteriaFields);

        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        params.preview = true;

        this.riMaintenanceService.getRiCriteriaList(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("previewCriteria results: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
            
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.riCriteriaRecords && data.riCriteriaRecords.length > 0) {
                    this.domain.previewCriteria = true;
                    this.domain.actualCriteriaGridData = data.riCriteriaRecords;
                    this.domain.RICriteriaListData =lodash.cloneDeep(data.riCriteriaRecords);
                    if (this.tipSharedService.stateInfoService.stateInfo.currentState == "/app/rimaintenance/rimaintenancecriteria") {
                        this.domain.dispatchEvent('RELOAD_CRITERIA_TAB');
                    } else {
                        this.navigate(['/app/rimaintenance/rimaintenancecriteria']);
                    }
                } else {
                    this.warningMessage = this.lang().NO_CRIT_FOUND;
                   
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    // Modify key Data
    showModifyKeyData() {
        this.keyDataGridData = [];
        this.keyDataModified = false;
        this.keyDataModifiedRow = null;
        this.keyDataSavedRow = null;
        this.currentSelectedKeyData = {};
        this.currentSelectedKeyDataIndex = 0;
        if (this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.riRecord.risn == this.domain.currentSelectedRI.risn) {
            this.keyDataOriginalData =lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
            this.loadKeyDataGrid();
        } else {
            let params = {
                "risn":         this.domain.currentSelectedRI.risn,
                "businessUnit": this.userData.businessUnit
            };
            this.riMaintenanceService.getRIIdent(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.keyDataOriginalData = data.transactList ? data.transactList : [];
                    this.loadKeyDataGrid();
                }
            });
        }
        
    }

    loadKeyDataGrid() {
        let self = this;
        let data = this.keyDataOriginalData;
        this.keyDataCurrentData =lodash.cloneDeep(data);
        this.keyDataModified = false;
        this.keyDataGridData = data;
        
        this.keyDataGridConfig = this.getKeyDataGridConfig();

        ($(this.domain.modifyKeyDataModal.nativeElement) as any).modal('show');

    }

    modifyKeyDataClickOk() {
        let fromHost = false;
        for (let row of this.keyDataCurrentData) {
            if (row.fromHost) {
                fromHost = true;
            }
        }
        if (fromHost) {
            this.warningMessage = this.lang().FROM_HOST_WARNING;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS, this.enums.MESSAGE_DIALOG_BOX.OK).then(res2 => {
                        if (res2 == this.enums.MESSAGE_DIALOG_BOX.OK) {
                            this.saveKeyDataToDb();
                            
                        }
                    });
                }
            });
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.lang().PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.saveKeyDataToDb();
                    
                }
            });
        }
    }
//this grid is not used in anywhere.
    getKeyDataGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.keyDataGridContainer); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = this.riMaintenanceService.getModifyKeyDataColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            
            let dataGrid = this.domain.keyDataGrid.getGridInstance();

            // if (this.keyDataCurrentData.length > 0) {
            //     let filter = dataGrid.getCombinedFilter();
            //     $log.info('filter', filter);
            //     let sortOptions = dataGrid.getDataSource().sort();

            //     let lastSelectedRow = self.currentSelectedKeyData;
            //     let keys = dataGrid.getSelectedRowKeys();
            //     if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {})) {
            //         e.component.selectRowsByIndexes(0);
            //         self.riMaintenanceModifyKeyResultRowData = e.component.getSelectedRowsData(0)[0];
            //         if (self.riMaintenanceModifyKeyResultRowData) {
            //             this.currentSelectedKeyData = self.riMaintenanceModifyKeyResultRowData;
            //         }
            //     } else if (lastSelectedRow) {
            //         this.changeSelectedKeyData();
            //     }

            //     self.keyDataMapSource.filter(filter ? filter : null);
            //     self.keyDataMapSource.sort(sortOptions ? sortOptions : null);

            //     self.currentKeyDataResults = self.keyDataMapSource.store()._array;

            //     if (filter || sortOptions) {
            //         self.keyDataMapSource.load()
            //             .done(function (items) {
            //                 $log.info('My filtered datasource', items);
            //                 self.currentKeyDataResults = items;
            //                 if (!self.firstRITraceableResultLoad) {
            //                     self.currentSelectedKeyDataIndex = 0;
            //                     self.currentSelectedKeyData = self.currentKeyDataResults[self.currentSelectedKeyDataIndex];
            //                     self.changeSelectedKeyData();
            //                 } else {
            //                     self.firstRITraceableResultLoad = false;
            //                 }
            //             });
            //     }
            // }
        };
        // let superCustomizeColumns = gridConfig.customizeColumns;
    
        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     superCustomizeColumns(columns);
        //     if (refreshColumnOnly) {
        //         return;
        //     }
        //     $.each(columns, function (index, col) {
        //         if (col.dataField === 'manufacturer') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.manufacturer) {
        //                     container.append(`${options.data.manufacturer} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openKeyDataManufacturerFindForm(${options.rowIndex})"></i>`)(self.scope));
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.manufacturer,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //                             options.setValue(e.value ? e.value.toUpperCase() : '');
        //                         }
        //                     });
        //                 let template = "";
        //                 template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openKeyDataManufacturerFindForm(${options.rowIndex})">`;
        //                 template += `</i>`;
        //                 cellElement.append(self.$compile(template)(self.scope));
        //             };
        //         }
        //     });
        // };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedKeyData = e.data;
                this.currentSelectedKeyDataIndex = this.currentKeyDataResults.findIndex(row => row.riTransactPk == e.data.riTransactPk);
                this.changeSelectedKeyData();
            }
        };
        gridConfig.onRowUpdated = (e) => {
            this.keyDataModified = true;
        };
        gridConfig.onEditorPreparing = (e) => {
            this.currentSelectedKeyData = e.row.data;
            this.currentSelectedKeyDataIndex = this.currentKeyDataResults.findIndex(row => row.riTransactPk == e.row.data.riTransactPk);
            this.changeSelectedKeyData();
        };
        return gridConfig;
    }
    manufacturerValueChanged(e: ValueChangedEvent, options:any){
        options.setValue(e.value ? e.value.toUpperCase() : '');
    }    
    changeSelectedKeyData() {
        let dataGrid = this.domain.keyDataGrid.getGridInstance();
        dataGrid.selectRows([this.currentSelectedKeyData], false);
    }

    allowKeyDataFirst() {
        return this.currentSelectedKeyDataIndex != 0 && this.currentKeyDataResults.length;
    }

    allowKeyDataPrev() {
        return this.currentSelectedKeyDataIndex != 0 && this.currentKeyDataResults.length;
    }

    allowKeyDataNext() {
        return this.currentSelectedKeyDataIndex != this.currentKeyDataResults.length - 1 && this.currentKeyDataResults.length;
    }

    allowKeyDataLast() {
        return this.currentSelectedKeyDataIndex != this.currentKeyDataResults.length - 1 && this.currentKeyDataResults.length;
    }

    canSaveKeyData() {
        return this.keyDataModified;
    }

    canCancelKeyData() {
        return this.keyDataModified;
    }

    firstKeyData() {
        this.currentSelectedKeyDataIndex = 0;
        this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    prevKeyData() {
        this.currentSelectedKeyDataIndex--;
        this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    nextKeyData() {
        this.currentSelectedKeyDataIndex++;
        this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    lastKeyData() {
        this.currentSelectedKeyDataIndex = this.currentKeyDataResults.length - 1;
        this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    cancelKeyDataChanges() {
        if (this.canCancelKeyData()) {
            this.currentSelectedKeyData = {};
            this.currentSelectedKeyDataIndex = 0;
            this.loadKeyDataGrid();
        }
    }

    saveKeyDataToDb() {
        let params = {
            "risn":         this.domain.currentSelectedRI.risn,
            "businessUnit": this.userData.businessUnit,
            "transactList": this.keyDataCurrentData,
            "serialOnly":   false
        };
        this.riMaintenanceService.saveRITransactList(params).subscribe(data => {
            if (!data.message) {
                this.keyDataOriginalData = data.transactList;
                this.cancelKeyDataChanges();
                this.domain.dispatchEvent('RI_MAINTENANCE_RECORD_CHANGED');
            }
        });
    }

    // find forms

    openPartNumberFindForm() {
        this.domain.partNumberFindForm.loadComponent()
        .then( component => {
            component.showFindForm(false);
        });
    }
    partNumberFindFormGridClickOK(data) {
        this.previewCriteriaFields.partNumber = data[0].partNumber;
        
    }

    openPartGroupFindForm() {
        this.domain.partGroupFindForm.loadComponent()
        .then( component => {
            component.showFindForm(false);
        });
    }
    partGroupFindFormGridClickOK(data) {
        this.previewCriteriaFields.partGroup = data[0].partGroup;
       
    }

    openCommodityFindForm() {
        this.domain.commodityFindForm.loadComponent()
        .then( component => {
            component.showFindForm(false);
        });
    }
    commodityFindFormGridClickOK(data) {
        this.previewCriteriaFields.commRefNum = data[0].commRefNum;
       
    }

    openSupplierFindForm() {
        this.domain.supplierFindForm.loadComponent()
        .then( component => {
            component.showFindForm(false);
        });

    }
    supplierFindFormGridClickOK(data) {
        this.previewCriteriaFields.supplier = data.supplierNumber;
       
    }
    validateSupplierAndGetSiteCodes() {

    }

    openManufacturerFindForm() {
        this.fromKeyData = false;
       
        this.domain.manufacturerFindForm.loadComponent()
        .then( component => {
            component.showFindForm(false);
        });
    }
    manufacturerFindFormGridClickOK(data) {
        if (this.fromKeyData == true) {
            this.currentSelectedKeyData.manufacturer = data[0].manufacturer;
            this.currentSelectedKeyData.manufacturerDesc = data[0].manufacturerDesc;
        } else {
            this.previewCriteriaFields.manufacturer = data[0].manufacturer;
        }
        
    }

    openCustomerFindForm() {
        this.domain.customerFindForm.loadComponent()
        .then( component => {
            component.showFindForm("IP", false);
        });
    }
    customerFindFormGridClickOK(data) {
        this.previewCriteriaFields.customer = data[0].customer;
       
    }

    openWarehouseFindForm() {
        this.domain.warehouseFindForm.loadComponent()
        .then( component => {
            component.showFindForm(false);
        });
    }
    warehouseFindFormGridClickOK(data) {
        this.previewCriteriaFields.warehouse = data.warehouse;
       
    }

    openPartFamilyFindForm() {
        this.domain.partFamilyFindForm.loadComponent()
        .then( component => {
            component.showFindForm(false);
        });
    }
    partFamilyFindFormGridClickOK(data) {
        this.previewCriteriaFields.partFamily = data[0].partFamily;
      
    }
// this findform is used in a grid . but that grid is not integrated anywhere.
    openKeyDataManufacturerFindForm(index) {
        let data = this.currentKeyDataResults[index];
        this.fromKeyData = true;
        this.currentSelectedKeyData = data;
        this.currentSelectedKeyDataIndex = index;
        this.changeSelectedKeyData();
       
        // this.KeyDataManufacturerFindForm.loadComponent()
        // .then( component => {
        //     component.showFindForm(false);
        // });
    }

    // Purchasing Details

    canViewPurchasingDetails() {
        return this.domain.currentSelectedRI.inspStatus && this.domain.currentSelectedRI.inspStatus != 'W' && this.domain.riSetup.activatePurchDetail != 'D';
    }

    openPurchasingDetail() {
        let params = {
            "risn":         this.domain.currentSelectedRI.risn,
            "businessUnit": this.userData.businessUnit
        };
        this.riMaintenanceService.riGetPurchasingDetail(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.clauseList = data.clauseList ? data.clauseList : [];
                this.riPoLineItem = data.riPoLineItem;
               
               this.purchasingDetailsConfig = this.getPurchasingDetailGridConfig();
                ($(this.domain.purchasingDetails.nativeElement) as any).modal('show');
                this.loadPoLineNotes();
                this.loadPoHeaderNotes();
                if (this.clauseList[0]) {
                    this.loadClauseIdNotes(this.clauseList[0]);
                }
            }
        });

        this.disableAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };
    }

    getPurchasingDetailGridConfig() {
        
        let gridConfig = GridComponent.getGridDefaultConfig(this.RIPurchasingDetailsGridContainer); 
        gridConfig.columns = this.riMaintenanceService.getPurchasingDetailsColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.onContentReady = (e) => {
          
            let dataGrid = this.domain.RIPurchasingDetailsGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadClauseIdNotes(e.data);
            }
        };
        gridConfig.height = 200;
        return gridConfig;
    }

    loadClauseIdNotes(clause) {
        this.getMemoText(clause.clauseMtsn).then(data => {
            setTimeout(() => {
                this.clauseIdNotesText = data;
            }, 0);
        }).catch(err => {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    loadPoLineNotes() {
        this.getMemoText(this.riPoLineItem.purchNotesMtsn).then(data => {
            setTimeout(() => {
                this.poLineText = data;
            }, 0);
        }).catch(err => {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    loadPoHeaderNotes() {
        this.getMemoText(this.riPoLineItem.purchHeaderNotesMtsn).then(data => {
            setTimeout(() => {
                this.poLineHeaderText = data;
            }, 0);
        }).catch(err => {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let riMemoTextRequestDTO = {
                    "moduleType":   "RI",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                if (riMemoTextRequestDTO.mtsn != null && riMemoTextRequestDTO.mtsn != 0) {
                    this.riMaintenanceService.getMemoText(riMemoTextRequestDTO).subscribe(data => {
                        if (data.message) {
                            rej(this.lang()[data.message] ? this.lang()[data.message] : data.message);
                        } else {
                            res(data.memoHtml);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

    // Reverse Function

    canReverse() {
        return !this.domain.isScreenReadOnly && !this.domain.recordIsEdited && this.domain.riPwAdmin.alwInspReverse == 'T' && this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn && this.getInspStatus() != 'W';
    }

    getInspStatus() {
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
            return this.domain.modifiedRiIdentRec.riRecord.inspStatus;
        } else if (this.domain.currentSelectedRI) {
            return this.domain.currentSelectedRI.inspStatus;
        } else {
            return null;
        }
    }

    reverseInspection(reversalComment?: string) {
        const currentStatus = this.domain.currentSelectedRI && this.domain.currentSelectedRI.inspStatus;
        if (currentStatus === 'S') {
            const spcCheckParams = {
                businessUnit: this.userData.businessUnit,
                modLinkSn: this.domain.currentSelectedRI.risn,
                modLinkFrom: 'RI'
            };
            firstValueFrom(this.angularDataService.checkSpcSessionLink(spcCheckParams).pipe(map(r => r.body))).then(spcCheck => {
                if (!spcCheck.hasSpcSession || spcCheck.spcParam === 'N') {
                    this.doReverseInspection(reversalComment, false);
                } else if (spcCheck.spcParam === 'M') {
                    const msg = this.lang().SPC_SESSION_EXISTS_RI_REVERSE_CONFIRM || 'An SPC session exists for this RI record. Do you want to delete the SPC session as well?';
                    this.tipSharedService.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(spcResult => {
                        this.doReverseInspection(reversalComment, spcResult == this.enums.MESSAGE_DIALOG_BOX.YES);
                    });
                } else if (spcCheck.spcParam === 'P') {
                    const msg = this.lang().SPC_SESSION_EXISTS_RI_REVERSE_PREVENT || 'An SPC session exists for this RI record. Click OK to reverse the RI record and delete the SPC session, or Cancel to abort.';
                    this.tipSharedService.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(spcResult => {
                        if (spcResult == this.enums.MESSAGE_DIALOG_BOX.OK) {
                            this.doReverseInspection(reversalComment, true);
                        }
                    });
                }
            });
        } else {
            this.doReverseInspection(reversalComment, false);
        }
    }

    doReverseInspection(reversalComment?: string, deleteSpcSession?: boolean) {
        let params = {
            "risn":             this.domain.currentSelectedRI.risn,
            "businessUnit":     this.userData.businessUnit,
            "reversalComment":  reversalComment,
            "deleteSpcSession": !!deleteSpcSession
        };
        this.riMaintenanceService.riReverseRiRecord(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.initializeRiRecord();
            }
        });
    }

    getEditorConfigClauseNote() {
       let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
       
        setHtmlConfigToComponent(this.domain.clauseIdNotesTextHtmlEditorComponent, editorConfig);
    }

    getEditorConfigLineNotes() {
      
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.domain.poLineTextHtmlEditorComponent, editorConfig);
    }

    getEditorConfigHeaderNotes() {

        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.domain.poLineHeaderTextHtmlEditorComponent, editorConfig);
    }

    checkNavigationValidity(transitionInfo?: any) {
        let tabs = [ "rimaintenanceidentification", "rimaintenancedatedetail", "rimaintenanceclausecode", "rimaintenancetraceablecodes" ];
        for (let tab of tabs) {

         if (transitionInfo.goingToState.includes(tab)) {
                 return true;
            }
        }
        return !this.domain.recordIsEdited;
    }

    cleanup(eventType?: string, transitionInfo?: any): boolean {
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (!this.checkNavigationValidity(transitionInfo) || this.domain.subrecordIsEdited) {
                    doLogout = false;
                    this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                doLogout = false;
                break;
        }
        return doLogout;
    }

}

