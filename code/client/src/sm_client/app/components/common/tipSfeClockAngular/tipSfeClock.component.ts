// LINT_TAG B789967B56596ED38DB6608575DD4B9CAA991CB11C4D8B4E8EC458DCFE604F1A
'use strict';

import $log from 'hlog';
import lodash from 'lodash';
import { OnInit, AfterViewInit, Component, ElementRef, Input, ViewChild, Output } from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import DataService from '../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { showModal, hideModal } from '../../../utils/htmlComponentUtils';
import { firstValueFrom } from '../../../utils/observableUtils';
import { getVariMessage, buildfailedOpCode } from '../../../utils/tipUtils';
import Enums from '../enums';
import { TipTwoPaneFormComponent } from '../tipTwoPaneForm/tipTwoPaneForm.component';
import { NonconformanceFindFormComponent } from '../findFormAngular/nonconformanceFindForm/nonconformanceFindForm.component';
import { GridComponent, gridGetSelectedRowsDataAll, getGridInstance } from '../../tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { Subject } from 'rxjs';
import { SfeClockOnOffResponseDTO } from '../../../common/dataservice/dto/sfeClockOnOffResponseDTO.model';

@Component({
  selector: 'tip-sfe-clock',
  templateUrl: './tipSfeClock.html'
})
export class TipSfeClockComponent implements OnInit, AfterViewInit {
	@Input() lang: any;
    @Output() refreshMultiClockState: Function;
	@ViewChild('sfeClockOnModal', { static: false }) sfeClockOnModal: ElementRef;
	@ViewChild('sfeClockMultiModal', { static: false }) sfeClockMultiModal: ElementRef;
	@ViewChild('sfeClockWarning', { static: false }) sfeClockWarning: ElementRef;
	@ViewChild('sfeClockWarningWithGrid', { static: false }) sfeClockWarningWithGrid: ElementRef;
	@ViewChild('sfeClockYesNoModal', { static: false }) sfeClockYesNoModal: ElementRef;
	@ViewChild(TipTwoPaneFormComponent) twoPaneForm: TipTwoPaneFormComponent;
	@ViewChild(NonconformanceFindFormComponent) nonconformanceFindForm: NonconformanceFindFormComponent;

    dataService: DataService;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    userData: any;
    formCaption: string;
    warningMessage: string;
    enums: Enums;
    confirmButtonDisabled: boolean;
    failOnWarn: boolean;
    userId: string;
    loginAuthenticated: string;
    password: string;
    doExtendChecks: boolean;
    assigned: any[];
    unassigned: any[];
    sfeDomain: any;
    multiFlag: boolean;
    formLoaded: any;
    ncNumber: any;
    sfeClockGridConfig: TipGridConfig<any>;
    loginid: string;
    canClockOffAnyUser: boolean;
    externalApiEnabled: boolean;
    isForExternalDataSend: boolean;
    sfeClockGridData: any;
    clockState: any;
    onFlag: boolean;
    ynBranch: string;
    multiClockedInPendingData: any;
    failedOpCodeList: any[];
    laborType: string;
    isLoginDisabled: boolean;
    isPwDisabled: boolean;
    isNcNumberDisabled: boolean;
    laborTypeDisable: boolean;
    timeChargeType: string;
    sfeClockGridContainer: string;
    sfeMultiClockScreenViewOnly: boolean;
    barCodeInput: string;
    chargeTypeList: any;
    $deferredObservable: Subject<DeferredReturnVal>;
    incompleteOpCodeGridId: string;
    failedOpCodeGridData: any[]; 

	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
        this.dataService = dataService;
		this.angularDataService = angularDataService;
		this.messageDialogBoxService = messageDialogBoxService;
        this.userData = dataService.getUser().getUserData();
    }
    
    ngOnInit(): void {
        this.enums = new Enums();
        this.formLoaded = {
            "nonconformance": false
        }
        this.sfeClockGridContainer = "sfeClockGridContainer";
        this.incompleteOpCodeGridId = "incompOpGridContainerSfeClock";
    }

	ngAfterViewInit(): void {
	}

    sfeClockMultiCancel() {
        hideModal(this.sfeClockMultiModal.nativeElement);
        
        this.handleRefreshMultiClockState();
        let val = {
            "userId":    null,
            "message":   null,
            "clockedOn": false
        };
        this.resolveDeferredObservable(val);
    }

    sfeClockOnModalCancel() {
        hideModal(this.sfeClockOnModal.nativeElement);
        this.setFocusToBarcodeInput("barCodeInput");
        let val = {
            "userId":    this.userId,
            "message":   null,
            "clockedOn": false
        };
        this.resolveDeferredObservable(val);
    }

    sfeClockOnModalOK() {
        $log.info("sfeClockOnModalOK: ", this.doExtendChecks);
        if (this.doExtendChecks) {
            this.extendChecks();
        } else {
            hideModal(this.sfeClockOnModal.nativeElement);
            
            this.serverClockOn().subscribe(data => {
                if (data.message) {
                    this.warningMessage = getVariMessage(this.lang, data.message);
                    this.failOnWarn = true;
                    showModal(this.sfeClockWarning.nativeElement);
                } else {
                    if (data.clockedOnOperationStatusChanged && data.clockedOnOperationStatus && ( data.clockedOnOperation == this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode )) {
                        this.updateSelectedOperationStatus(data.clockedOnOperationStatus);
                    }
                    // resolve
                    let val = {
                        "userId":    this.userId,
                        "message":   null,
                        "clockedOn": true
                    };
                    this.handleRefreshMultiClockState();
                    this.resolveDeferredObservable(val);
                }
            });
            this.setFocusToBarcodeInput("barCodeInput");
        }
    }

    extendChecks() {
        $log.info("extendChecks");
        let currentOp = this.sfeDomain.currentOperationInfo;
        let params = {
            "workOrder":    this.sfeDomain.selectedWorkOrderData.workOrder,
            "businessUnit": this.userData.businessUnit,
            "operation":    currentOp.woOperationStepRecord.operationCode,
            "stepOrder":    currentOp.woOperationStepRecord.stepOrder,
            "subStepOrder": currentOp.woOperationStepRecord.stepOrderSub,
            "controlMfg":   currentOp.operation.opControlManufacturing
        };
        
        this.angularDataService.getGSerialAssignRecords(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = getVariMessage(this.lang, data.message);
                this.failOnWarn = true;
                hideModal(this.sfeClockOnModal.nativeElement);
                showModal(this.sfeClockWarning.nativeElement);
            } else {
                if (data.serializedWorkOrder == true) {
                    this.assigned = [];
                    this.unassigned = data.gSerialUnassigned;
                    //if only one unassigned serial number then don't open serial number selection(openTwoPaneForm)
                    if (this.unassigned.length > 1) {
                        let minLeft = 0;
                        let minRight = 1;
                        let lrparams = {
                            "title":        this.lang.ALLOCATED_SN_FROM_WO,
                            "itemOneTitle": this.lang.PART_NUMBER,
                            "itemOne":      this.sfeDomain.selectedWorkOrderData.partNumber,
                            "itemTwoTitle": this.lang.WORK_ORDER,
                            "itemTwo":      this.sfeDomain.selectedWorkOrderData.workOrder,
                            "leftTitle":    this.lang.UNASSIGNED,
                            "leftItems":    this.unassigned,
                            "rightTitle":   this.lang.ASSIGNED,
                            "rightItems":   this.assigned,
                            "minLeft":      minLeft,
                            "minRight":     minRight
                        };
                        this.twoPaneForm.openTwoPaneForm(lrparams);
                    } else {
                        this.assigned = this.unassigned;
                        this.clockOnValidateSerialNumbers();
                    }
                } else {
                    let priorOpCompleted = this.priorStepOrdersIncomplete(this.sfeDomain.currentOperationInfo.woOperationStepRecord, this.sfeDomain.originalOperationGridData);
                    if (this.sfeDomain.currentOperationInfo.operation && this.sfeDomain.currentOperationInfo.operation.preventIfPriorIncomplete == "T" && priorOpCompleted != null) {
                        this.warningMessage = this.lang.WARN_COMPLETE_PRIOR_OPERATION_SIMPLE;
                        this.failOnWarn = true;
                        if (this.multiFlag) {
                            hideModal(this.sfeClockMultiModal.nativeElement);
                        } else {
                            hideModal(this.sfeClockOnModal.nativeElement);
                        }
                        this.failedOpCodeGridData = this.failedOpCodeList;
                        showModal(this.sfeClockWarningWithGrid.nativeElement);
                    } else {
                        this.doExtendChecks = false;
                        if (this.multiFlag) {
                            this.sfeMultiClockProcessInternalClockInBeforeSave(this.multiClockedInPendingData);
                        } else {
                            this.sfeClockOnModalOK();
                        }
                    }
                }
            }
        });
    }

    getOpCodeFailiedDataGridConfig(gridId) {
        
        let gridContainer = "sfeClockFailedDataGridContainer";
        var gridConfig = GridComponent.getGridDefaultConfig(gridContainer);
        var customGridConfig = {
            "dataSource": {
                "store": {
                    "type": "array",
                    "key":  "operationCode",
                    "data": []
                }
            },
            "columnAutoWidth": false,
            "height":          250,
            "headerFilter":    { "visible": false },
            "wordWrapEnabled": false,
            "columns":         [ {
                "alignment": 'center',
                "dataField": "stepOrder",
                "caption":   this.lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": "stepOrderSub",
                "caption":   this.lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": "stepOrderDesc",
                "caption":   this.lang.STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": "operationCode",
                "caption":   this.lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": "operationCodeDesc",
                "caption":   this.lang.OPERATION_CODE_DESC
            }
            ],
            "onContentReady": (e) => {
                $log.info("onContentReady up: ", e);
            },
            "masterDetail": {
                "enabled":  true,
                "template": function (container, options) {
                    var ChildData = options.data;

                    container.addClass("internal-grid-container");

                    ($("<div>") as any)
                        .addClass("internal-grid")
                        .dxDataGrid({
                            "allowColumnReordering": true,
                            "headerFilter":          {
                                "visible": false
                            },
                            "rowAlternationEnabled": true,
                            "selection":             {
                                "mode": 'single'
                            },
                            "wordWrapEnabled": false,
                            "columnAutoWidth": true,
                            "onRowClick":      (info) => {
                                info.jQueryEvent.stopPropagation();
                            },
                            "onInitialized": (e) => {
                                $log.info("onInitialized in: ", e);
                            },
                            "columns": [ {
                                "alignment": 'center',
                                "dataField": "serialNumber",
                                "caption":   this.lang.SERIAL_NUMBER
                            }
                            ],
                            "dataSource": {
                                "store": {
                                    "type": "array",
                                    "key":  "serialNumber",
                                    "data": ChildData.serialList
                                }
                            }
                        }).appendTo(container);
                }
            }
        };
        let myConfig = lodash.merge({}, gridConfig, customGridConfig);
        ($("#" + gridId) as any).dxDataGrid(myConfig);
    }

    twoPaneDone() {
        $log.info("twoPaneDone");
        this.clockOnValidateSerialNumbers();
    }

    clockOnValidateSerialNumbers() {
        $log.info("clockOnValidateSerialNumbers");
        let currentOp = this.sfeDomain.currentOperationInfo;
        var params = {
            "workOrder":     this.sfeDomain.selectedWorkOrderData.workOrder,
            "businessUnit":  this.userData.businessUnit,
            "operation":     currentOp.woOperationStepRecord.operationCode,
            "stepOrder":     currentOp.woOperationStepRecord.stepOrder,
            "subStepOrder":  currentOp.woOperationStepRecord.stepOrderSub,
            "serialNumbers": this.assigned,
        };
        let nextIdx = 1 + this.sfeDomain.opGridResults.indexOf(currentOp.woOperationStepRecord);
        let nextOp = this.sfeDomain.opGridResults[nextIdx];
        if (nextOp) {
            params["nextOperation"] = nextOp.operationCode;
            params["nextStepOrder"] = nextOp.stepOrder;
            params["nextStepOrderSub"] = nextOp.stepOrderSub;
        }
        
        this.angularDataService.clockOnValidation(params).subscribe(data => {
            $log.info("clockOnValidation: ", data);
            if (data.message) {
                this.warningMessage = getVariMessage(this.lang, data.message);
                this.failOnWarn = true;
                if (this.multiFlag) {
                    hideModal(this.sfeClockMultiModal.nativeElement);
                } else {
                    hideModal(this.sfeClockOnModal.nativeElement);
                }
                showModal(this.sfeClockWarning.nativeElement);
            } else {
                this.sfeDomain.currentOperationInfo.operation.serialValidate = data;
                if (this.sfeDomain.currentOperationInfo.operation.preventIfPriorIncomplete == "T" && data.failedOpList.length > 0) {
                    this.warningMessage = this.lang.WARN_PREVENT_PRIOR_SERIALIZED_SIMPLE;
                    this.failOnWarn = true;
                    this.failedOpCodeGridData = data.failedOpList;
                    showModal(this.sfeClockWarningWithGrid.nativeElement);
                } else {
                    if (this.sfeDomain.currentOperationInfo.operation.warnOfOpenNc == "T" && (data.openNcList.length > 0)) {
                        this.warningMessage = this.lang.WARN_MSG_WHEN_OPEN_NC.replace("%1%", data.openNcList.toString());
                        this.ynBranch = 'WarnClockOn';
                        showModal(this.sfeClockYesNoModal.nativeElement);
                    } else if (this.sfeDomain.currentOperationInfo.operation.allowProWOpennc == "F" && (data.openNcList.length > 0)) {
                        this.warningMessage = this.lang.ALLOW_PROCESS_WHEN_OPEN_NC_MSG.replace("%1%", data.openNcList.toString());
                        if (this.multiFlag) {
                            hideModal(this.sfeClockMultiModal.nativeElement);
                        } else {
                            hideModal(this.sfeClockOnModal.nativeElement);
                        }
                        this.failOnWarn = true;
                        showModal(this.sfeClockWarning.nativeElement);
                    } else {
                        this.doExtendChecks = false;
                        this.sfeClockOnModalOK();
                    }
                }
            }
        });
    }

    priorStepOrdersIncomplete(row, gridData) {
        let response = null;
        this.failedOpCodeList = [];
        if (row && gridData && gridData.length > 1) {
            let selectedRowIndex = gridData.indexOf(row);
            for (let i = 0; i < selectedRowIndex; i++) {
                if (gridData[i].operationStatus != "C") {
                    response = gridData[i].operationCode;
                    this.failedOpCodeList.push(buildfailedOpCode(gridData[i]));
                    // break;
                }
            }
        }
        return response;
    }

    openMultiClockModal() {
        $log.info("openMultiClockModal");
        this.laborType = "REG";
        this.isLoginDisabled = false;
        this.loginid = this.userData.loginId;
        this.loginAuthenticated = this.loginid;
        this.isPwDisabled = true;
        this.isNcNumberDisabled = true;
        this.laborTypeDisable = false;
        this.isNcNumberDisabled = true;
        this.multiFlag = true;
        this.ncNumber = "";

        if (this.sfeDomain.currentOperationInfo && this.sfeDomain.currentOperationInfo.operation && this.sfeDomain.currentOperationInfo.operation.reworkStep == "T") {
            this.laborType = "REW";
            this.isNcNumberDisabled = false;
            this.laborTypeDisable = true;
        }
        showModal(this.sfeClockMultiModal.nativeElement);
    }

    sfeClockMultiOn() {
        $log.info("sfeClockMultiOn");
        if (this.checkAuthenticationMulti() && this.validateClockMultiOn()) {
            this.angularDataService.getCurrentDBTime()
                .subscribe(data => this.insertNewClockedInRecordInGrid(data.currentDate));
        }
    }

    validateClockMultiOn() {
        const existingRecord = this.sfeClockGridData
            .find(timeEntry => timeEntry.loginid == this.loginid && (timeEntry.transactType == 'I' || timeEntry.modified));
        if (existingRecord) {
            this.messageDialogBoxService
                .show(getVariMessage(this.lang, 'ALREADY_CLOCKED_ON_OR_UNCONFIRMED_CHANGE_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    insertNewClockedInRecordInGrid(currentDateTime) {
        let newRecord = this.newClockRec(currentDateTime);
        newRecord["modified"] = true;
        newRecord["loginid"] = this.loginid;
        newRecord["onFlag"] = true;
        if (this.isForExternalDataSend) {
            newRecord.timeChargeType = this.timeChargeType;
            if (this.timeChargeType == "L") {
                let nullableColumns = [ "stepOrder", "stepOrderSub" ];
                nullableColumns.forEach(column => newRecord[column] = newRecord[column] == 0 ? null : newRecord[column]);
            } else {
                this.clearFieldsForNonLaborChargeType(newRecord);
            }
        }
        this.sfeClockGridData.push(newRecord);
        this.confirmButtonDisabled = false;
    }

    clearFieldsForNonLaborChargeType(newRecord) {
        const fieldsNeedToBeNull = [ "stepOrder", "stepOrderSub", "workOrder", "orgId" ];
        fieldsNeedToBeNull.forEach(key => newRecord[key] = null);
        newRecord.stepOrderSub = 0;
    }

    sfeClockMultiOff() {
        $log.info("sfeClockMultiOff");
        let rows = gridGetSelectedRowsDataAll(this.sfeClockGridContainer);
        if (rows.length && this.validateClockMultiOff(rows)) {
            rows.forEach(row => {
                row.transactType = "O";
                row.onFlag = false;
                row.highlightGray = true;
                row.modified = true;
            });

            let gridInstance = getGridInstance( this.sfeClockGridContainer );
            if ( gridInstance ) {
                gridInstance.deselectRows(rows);
                gridInstance.repaint();
            }

            this.confirmButtonDisabled = false;
        }
    }

    validateClockMultiOff(rows) {
        if (this.canClockOffAnyUser) {
            return true;
        } else if (this.checkAuthenticationMulti() &&
            this.validateNoneOfTheSelectedRowsHaveUnconfirmedClockIn(rows) &&
            this.validateSelectedRowsHaveSameLogin(rows)) {
            return true;
        }
        return false;
    }

    validateNoneOfTheSelectedRowsHaveUnconfirmedClockIn(rows) {
        if (rows.find(row => row.transactType == "I" && row.modified)) {
            this.messageDialogBoxService.show(getVariMessage(this.lang, "THE_RECORD_CANNOT_BE_CLOCKED_OFF_UNTIL_CONFIRM"),
                this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    validateSelectedRowsHaveSameLogin(rows) {
        let rowsToDeselect = rows.filter(row => row.loginid != this.loginid);
        if (rowsToDeselect.length > 0) {
            let gridInstance = getGridInstance( this.sfeClockGridContainer );
            if ( gridInstance ) {
                gridInstance.deselectRows(rowsToDeselect);
                this.messageDialogBoxService.show(getVariMessage(this.lang, "ON_OR_MORE_LOGIN_ID_ARE_DIFFERENT"),
                    this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            return false;
        }
        return true;
    }

    checkAuthenticationMulti() {
        if (!this.loginAuthenticated) {
            this.messageDialogBoxService.show(getVariMessage(this.lang, "PLEASE_AUTHENTICATE_FIRST"), this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => $("#pwInput").trigger('focus'));
            return false;
        }
        return true;
    }

    getModifiedClockOnDataList() {
        return this.sfeClockGridData.filter(row => row.modified && row.onFlag);
    }

    getModifiedClockOffDataList() {
        return this.sfeClockGridData.filter(row => row.modified && !row.onFlag);
    }

    sfeMultiClockSaveForExternal() {
        const externalClockInDataList = this.getModifiedClockOnDataList();
        const externalClockOutDataList = this.getModifiedClockOffDataList();
        let params = {
            "externalClockInDataList":  externalClockInDataList,
            "externalClockOutDataList": externalClockOutDataList,
            "businessUnit":             this.userData.businessUnit
        };
        
        return firstValueFrom(this.angularDataService.externalClockInOut(params)).then(data => {
            let reload = true;
            if (data.message) {
                this.messageDialogBoxService.show(getVariMessage(this.lang, data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                if (data.message.includes("External Clock API Call Error")) {
                    this.markClockedOffRecords([ externalClockOutDataList ]);
                    reload = true;
                } else {
                    reload = false;
                }
            } else {
                this.markClockedOffRecords(externalClockOutDataList);
            }
            return reload;
        });
    }

    async sfeMultiClockSaveInternalClockOffRecords(clockedOffRecords) {
        let success = true;
        let params = {
            "businessUnit": this.userData.businessUnit,
            "sfeClockList": clockedOffRecords
        };
        let data: SfeClockOnOffResponseDTO = await firstValueFrom(this.angularDataService.saveMultiClockOffRecords(params));
        if (data.message) {
            this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            success = false;
        } else if (data.success) {
            this.markClockedOffRecords(clockedOffRecords);
        }
        return success;
    }

    async sfeMultiClockSaveForInternal() {
        const clockInDataList = this.getModifiedClockOnDataList();
        const clockOutDataList = this.getModifiedClockOffDataList();
        if (clockOutDataList.length &&
            !await this.sfeMultiClockSaveInternalClockOffRecords(clockOutDataList)) {
            return false;
        }
        if (clockInDataList.length) {
            const noError = await this.getState(true, true);
            if (noError) {
                this.sfeMultiClockProcessInternalClockInBeforeSave(clockInDataList);
            }
            return false;
        }
        return true;
    }

    sfeMultiCLockSaveForInternalSingleClockIn(sfeClock) {
        let params = {
            "sfeClock":       sfeClock,
            "gWorkOrderStep": this.getGWorkOrderStepForRequest()
        };

        return this.angularDataService.saveClockOnClockOffData(params).subscribe(data => {
            let clockedOnOperationStatus = null;
            let message = data.message;
            if (data.message) {
                message = data.message;
            } else {
                if (data.clockedOnOperationStatusChanged
                    && data.clockedOnOperationStatus
                    && ( data.clockedOnOperation == this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode )) {
                    clockedOnOperationStatus = data.clockedOnOperationStatus;
                }
                if (data.updatedSfeClockData) {
                    lodash.merge(sfeClock, data.updatedSfeClockData);
                    sfeClock.modified = false;
                    delete sfeClock.onFlag;
                }
            }
            return { clockedOnOperationStatus, message };
        });
    }

    sfeMultiClockSaveAllInternalClockInRecord(clockInDataList) {
        let promises = clockInDataList.map(sfeClock => this.sfeMultiCLockSaveForInternalSingleClockIn(sfeClock));
        return Promise.all(promises)
            .then(responses => {
                const clockedOnOperationStatus = responses.map(r => r.clockedOnOperationStatus).reduce((previous, current) => current == null ? previous : current,
                    null);
                const message = responses.map(r => r.message).reduce((previous, current) => current == null ? previous : current,
                    null);
                if (clockedOnOperationStatus) {
                    this.updateSelectedOperationStatus(clockedOnOperationStatus);
                }
                if (message) {
                    this.messageDialogBoxService.show(getVariMessage(this.lang, message), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        hideModal(this.sfeClockMultiModal.nativeElement);
                        if (this.$deferredObservable) {
                            let val = {
                                "userId":    this.userId,
                                "message":   getVariMessage(this.lang, message),
                                "clockedIn": true
                            }
                            this.resolveDeferredObservable(val);
                        }
                    });
                } else {
                    hideModal(this.sfeClockMultiModal.nativeElement);
                    this.handleRefreshMultiClockState();
                    if (this.$deferredObservable) {
                        const userId = clockInDataList[0].loginid;
                        let val = {
                            "userId":    userId,
                            "message":   null,
                            "clockedIn": true
                        }
                        this.resolveDeferredObservable(val);
                    }
                }
            });
    }

    sfeMultiClockProcessInternalClockInBeforeSave(clockInDataList: any, noCheckRequired?: any) {
        const alreadyHaveClockedInRecord = this.clockState && this.clockState.transactType == "I";
        this.multiClockedInPendingData = clockInDataList;
        if (noCheckRequired ||
            this.userData.businessUnitObj.allowClockMultipleOp == 'T' ||
            this.sfeDomain.offClockOffWarn ||
            (!alreadyHaveClockedInRecord && !this.doExtendChecks)) {
            this.sfeMultiClockSaveAllInternalClockInRecord(clockInDataList);
        } else if (alreadyHaveClockedInRecord) {
            this.ynBranch = 'CheckClockOffMulti';
            let t = this.lang.CLOCK_OFF_WARNING_MSG;
            this.warningMessage = t.replace("%1%", this.clockState.operationCode);
            this.warningMessage = this.warningMessage.replace( "%2%", this.clockState.stepOrder);
            this.warningMessage = this.warningMessage.replace( "%3%", this.clockState.stepOrderSub);
            showModal(this.sfeClockYesNoModal.nativeElement);
        } else if (this.doExtendChecks) {
            this.ynBranch = 'CheckClockOffMulti';
            this.extendChecks();
        }
    }

    sfeClockMultiOK() {
        $log.info("sfeClockMultiOK");
        let sfeClockPromise = Promise.resolve(false);
        const clockedInRecords = this.getModifiedClockOnDataList();
        if (this.isForExternalDataSend) {
            sfeClockPromise = this.sfeMultiClockSaveForExternal();
        } else {
            sfeClockPromise = this.sfeMultiClockSaveForInternal();
        }
        sfeClockPromise.then(reload => {
            if (reload) {
                this.handleRefreshMultiClockState();
                hideModal(this.sfeClockMultiModal.nativeElement);
                if (this.$deferredObservable) {
                    const userId = clockedInRecords.length > 0 ? clockedInRecords[0].loginid : this.userId;
                    let val = {
                        "userId":    userId,
                        "message":   null,
                        "clockedIn": clockedInRecords.length > 0
                    }
                    this.resolveDeferredObservable(val);
                }
            }
        });
    }

    sfeClockAuth() {
        $log.info("sfeClockAuth");
        let params = {};
        params["loginId"] = this.loginid;
        params["password"] = this.password;
        this.angularDataService.loginAuthenticate(params).subscribe( data => {
            $log.info("loginAuthenticate result: ", data);
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                setTimeout( () => {
                    $("#pwInput").focus();
                }, 0);
            } else {
                this.loginAuthenticated = data.loginId;
                this.password = "";
            }
        });
    }

    loginChanged() {
        this.loginid = this.loginid.toLowerCase();
        if (this.loginid != this.userData.loginId) {
            this.loginAuthenticated = "";
            this.isPwDisabled = false;
        } else {
            this.loginAuthenticated = this.userData.loginId;
            this.isPwDisabled = true;
        }
    }

    openSfeClockOnModal() {
        $log.info("openSfeClockOnModal");
        this.laborType = "REG";
        this.isNcNumberDisabled = true;
        this.laborTypeDisable = false;
        this.externalApiEnabled = lodash.get(this, "userData.businessUnitObj.gBusinessUnitExt.sendLaborChargingDataExt", "F") == "T";
        this.isNcNumberDisabled = true;
        if (this.sfeDomain.currentOperationInfo.operation && this.sfeDomain.currentOperationInfo.operation.reworkStep == "T") {
            this.laborType = "REW";
            this.isNcNumberDisabled = false;
            this.laborTypeDisable = true;
        }
        showModal(this.sfeClockOnModal.nativeElement);
        this.setFocusToBarcodeInput("barCodeInputSfeClockOnModal");
    }

    newClockRec(currentDateTime?: any) {
        let sfeClock = {
            "clockSn":        0,
            "loginid":        this.userId,
            "workOrder":      lodash.get(this, "sfeDomain.selectedWorkOrderData.workOrder", null),
            "operationCode":  lodash.get(this, "sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode", null),
            "timeChargeType": "L",
            "orgId":          lodash.get(this, "sfeDomain.selectedWorkOrderData.hostOrganization", null),
            "transactType":   "I",
            "stepOrder":      lodash.get(this, "sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder", 0),
            "stepOrderSub":   lodash.get(this, "sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub", 0),
            "workCenter":     lodash.get(this, "sfeDomain.currentOperationInfo.woOperationStepRecord.workCenter", null),
            "clockInOutTime": currentDateTime ? currentDateTime : null,
            "businessUnit":   this.userData.businessUnit,
            "laborType":      this.laborType,
            "rejectDocument": this.ncNumber,
            "deptNum":        lodash.get(this, "sfeDomain.currentOperationInfo.woOperationStepRecord.deptCode", null)
        };
        return sfeClock;
    }

    getGWorkOrderStepForRequest() {
        return {
            "workOrder":       this.sfeDomain.selectedWorkOrderData.workOrder,
            "operationStatus": this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationStatus,
            "whoModifiedStep": this.loginid,
            "stepOrder":       this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : 0,
            "stepOrderSub":    this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : 0,
            "businessUnit":    this.userData.businessUnit,
            "routeRev":        this.sfeDomain.currentOperationInfo.woOperationStepRecord.routeRev ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.routeRev : 0,
            "mfgQty":          null,
            "partNumber":      this.sfeDomain.selectedWorkOrderData.partNumber,
            "operationCode":   this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode
        };
    }

    serverClockOn() {
        $log.info("serverClockOn");
        if (this.sfeDomain.selectedWorkOrderData && this.sfeDomain.selectedWorkOrderData.workOrder && this.sfeDomain.currentOperationInfo.woOperationStepRecord && this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode) {
            let sfeClock = this.newClockRec();

            let gWorkOrderStep = {
                "workOrder":       this.sfeDomain.selectedWorkOrderData.workOrder,
                "operationStatus": this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationStatus,
                "whoModifiedStep": this.userId,
                "stepOrder":       this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : 0,
                "stepOrderSub":    this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : 0,
                "businessUnit":    this.userData.businessUnit,
                "routeRev":        this.sfeDomain.currentOperationInfo.woOperationStepRecord.routeRev ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.routeRev : 0,
                "mfgQty":          null,
                "partNumber":      this.sfeDomain.selectedWorkOrderData.partNumber,
                "operationCode":   this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode
            };

            let params = {
                "sfeClock":       sfeClock,
                "gWorkOrderStep": gWorkOrderStep
            };

            return this.angularDataService.saveClockOnClockOffData(params);
        }
    }

    serverClockOff() {
        $log.info("serverClockOff");
        let crec;
        crec = lodash.cloneDeep(this.clockState);
        crec.clockSn = 0;
        crec.transactType = 'O';
        crec.clockInOutTime = null;
        crec.sfeClockPk = 0;
        let params = {
            "sfeClock":       crec,
            "gWorkOrderStep": null
        };
        return this.angularDataService.saveClockOnClockOffData(params);
    }

    sfeClockYesNoNo() {
        hideModal(this.sfeClockYesNoModal.nativeElement);
        this.setFocusToBarcodeInput("barCodeInput");
        let val = {
            "userId":    this.userId,
            "message":   this.warningMessage,
            "clockedIn": false
        };
        if ('WarnClockOn' == this.ynBranch) {
            if (this.multiFlag) {
                hideModal(this.sfeClockMultiModal.nativeElement);
            } else {
                hideModal(this.sfeClockOnModal.nativeElement);
            }
        }
        this.resolveDeferredObservable(val);
    }

    sfeClockYesNoYes() {
        
        hideModal(this.sfeClockYesNoModal.nativeElement);
        this.setFocusToBarcodeInput("barCodeInput");
        switch (this.ynBranch) {
            case 'WarnClockOn':
                this.doExtendChecks = false;
                if (this.multiFlag) {
                    this.checkState();
                } else {
                    this.sfeClockOnModalOK();
                }
                break;
            case 'WarnClockOff':
                this.serverClockOff().subscribe(data => {
                    if (data.message) {
                        this.warningMessage = getVariMessage(this.lang, data.message);
                        this.failOnWarn = true;
                        showModal(this.sfeClockWarning.nativeElement);
                    } else {
                        let val = {
                            "userId":     this.userId,
                            "message":    "",
                            "clockedOff": true
                        };
                        this.handleRefreshMultiClockState();
                        this.resolveDeferredObservable(val);
                    }
                });
                break;
            case 'CheckClockOff':
                this.serverClockOff().subscribe(data => {
                    if (data.message) {
                        this.warningMessage = getVariMessage(this.lang, data.message);
                        this.failOnWarn = true;
                        showModal(this.sfeClockWarning.nativeElement);
                    } else {
                        this.handleRefreshMultiClockState();
                        this.openSfeClockOnModal();
                    }
                });
                break;
            case 'CheckClockOffMulti':
                this.serverClockOff().subscribe(data => {
                    if (data.message) {
                        this.warningMessage = getVariMessage(this.lang, data.message);
                        this.failOnWarn = true;
                        showModal(this.sfeClockWarning.nativeElement);
                    } else {
                        this.sfeMultiClockProcessInternalClockInBeforeSave(this.multiClockedInPendingData, true);
                    }
                });
                break;
            default:
                $log.info("default on sfeClockYesNoYes switch, should never get here...");
                break;
        }
    }

    updateSelectedOperationStatus(updatedOperationStatus) {
        this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationStatus = updatedOperationStatus;
        let selectedStep = this.sfeDomain.currentOperationInfo.woOperationStepRecord;
        //Update operation quick grid if on instructions tab
        this.showUpdatedOperationStatusInGrid(this.sfeDomain.sfeOperationQuickGridData, selectedStep);

        //update operation grid if on operations tab
        this.showUpdatedOperationStatusInGrid(this.sfeDomain.originalOperationGridData, selectedStep);
    }

    showUpdatedOperationStatusInGrid(gridData, selectedStep) {
        let correspondingOperationGridRecord = this.findCorrespondingGridRecord(gridData, selectedStep);
        if (correspondingOperationGridRecord) {
            correspondingOperationGridRecord.operationStatus = selectedStep.operationStatus;
        }
    }

    findCorrespondingGridRecord(gridData, selectedStep) {
        return gridData.find(record => record.workOrder == selectedStep.workOrder
            && record.stepOrder == selectedStep.stepOrder && record.stepOrderSub == selectedStep.stepOrderSub);
    }

    checkMatchStep() {
        // Are we already clocked into this?
        return (this.clockState.workOrder == this.sfeDomain.selectedWorkOrderData.workOrder
            && this.clockState.operationCode == this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode
            && this.clockState.stepOrder == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder
            && this.clockState.stepOrderSub == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub);
    }

    handleRefreshMultiClockState() {
        this.confirmButtonDisabled = true;
        if (this.refreshMultiClockState) {
            this.refreshMultiClockState();
        }
    }

    checkState(openMultiClockModalBeforeClockOn?: any) {
        if (this.onFlag && !this.multiFlag) {
            // clock on
            if (this.clockState && this.clockState.transactType == 'I') {
                if (this.checkMatchStep()) {
                    let val = {
                        "userId":    this.userId,
                        "message":   null,
                        "clockedOn": false
                    };
                    this.resolveDeferredObservable(val);
                } else {
                    this.ynBranch = 'CheckClockOff';
                    if (this.sfeDomain.offClockOffWarn) {
                        this.sfeClockYesNoYes();
                    } else {
                        // do you want to clock off?
                        let t = this.lang.CLOCK_OFF_WARNING_MSG;
                        this.warningMessage = t.replace("%1%", this.clockState.operationCode);
                        this.warningMessage = this.warningMessage.replace( "%2%", this.clockState.stepOrder);
                        this.warningMessage = this.warningMessage.replace( "%3%", this.clockState.stepOrderSub);

                        showModal(this.sfeClockYesNoModal.nativeElement);
                    }
                }
            } else {
                this.openSfeClockOnModal();
            }
        } else if (!this.onFlag && !this.multiFlag) {
            // clock off
            if (this.clockState && this.clockState.transactType == 'I') {
                this.ynBranch = 'WarnClockOff';
                if (this.sfeDomain.offClockOffWarn) {
                    this.sfeClockYesNoYes();
                } else {
                    // do you want to clock off?
                    let t = this.lang.CLOCK_OFF_WARNING_MSG;
                    this.warningMessage = t.replace("%1%", this.clockState.operationCode);
                    this.warningMessage = this.warningMessage.replace( "%2%", this.clockState.stepOrder);
                    this.warningMessage = this.warningMessage.replace( "%3%", this.clockState.stepOrderSub);
                    showModal(this.sfeClockYesNoModal.nativeElement);
                }
            } else {
                // no need to clock off...
                let val = {
                    "userId":     this.userId,
                    "message":    null,
                    "clockedOff": false
                };
                this.resolveDeferredObservable(val);
            }
        } else if (this.multiFlag) {
            if (this.onFlag) {
                if (this.clockState && this.clockState.transactType == 'I') {
                    if (this.checkMatchStep()) {
                        // already logged into this op/step
                        let val = {
                            "userId":    this.userId,
                            "message":   null,
                            "clockedOn": false
                        };
                        this.resolveDeferredObservable(val);
                    } else {
                        this.ynBranch = 'CheckClockOffMulti';
                        if (this.sfeDomain.offClockOffWarn) {
                            this.sfeClockYesNoYes();
                        } else {
                            if (this.userData.businessUnitObj.allowClockMultipleOp == 'T') {
                                //If clocking on to multiple operation is allowded
                                
                                this.serverClockOn().subscribe(data => {
                                    if (data.message) {
                                        this.warningMessage = getVariMessage(this.lang, data.message);
                                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                            // after OK actions
                                            let val = {
                                                "userId":    this.userId,
                                                "message":   this.warningMessage,
                                                "clockedOn": false
                                            };
                                            this.resolveDeferredObservable(val);
                                            hideModal(this.sfeClockMultiModal.nativeElement);
                                        });
                                    } else {
                                        if (data.clockedOnOperationStatusChanged && data.clockedOnOperationStatus && ( data.clockedOnOperation == this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode )) {
                                            this.updateSelectedOperationStatus(data.clockedOnOperationStatus);
                                        }
                                        // resolve
                                        let val = {
                                            "userId":    this.userId,
                                            "message":   null,
                                            "clockedOn": true
                                        };
                                        this.resolveDeferredObservable(val);
                                        hideModal(this.sfeClockMultiModal.nativeElement);
                                        this.handleRefreshMultiClockState();
                                    }
                                });
                            } else {
                                //do you want to clock off?
                                let t = this.lang.CLOCK_OFF_WARNING_MSG;
                                this.warningMessage = t.replace("%1%", this.clockState.operationCode);
                                this.warningMessage = this.warningMessage.replace( "%2%", this.clockState.stepOrder);
                                this.warningMessage = this.warningMessage.replace( "%3%", this.clockState.stepOrderSub);
                                showModal(this.sfeClockYesNoModal.nativeElement);
                            }
                        }
                    }
                } else {
                    if (this.doExtendChecks) {
                        this.extendChecks();
                    } else {
                        if (openMultiClockModalBeforeClockOn) {
                            this.clockMulti(false, this.$deferredObservable);
                        } else {
                            
                            this.serverClockOn().subscribe(data => {
                                if (data.message) {
                                    this.warningMessage = getVariMessage(this.lang, data.message);
                                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                                        // after OK actions
                                        let val = {
                                            "userId":    this.userId,
                                            "message":   this.warningMessage,
                                            "clockedOn": false
                                        };
                                        this.resolveDeferredObservable(val);
                                        hideModal(this.sfeClockMultiModal.nativeElement);
                                    });
                                } else {
                                    if (data.clockedOnOperationStatusChanged && data.clockedOnOperationStatus && ( data.clockedOnOperation == this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode )) {
                                        this.updateSelectedOperationStatus(data.clockedOnOperationStatus);
                                    }
                                    // resolve
                                    let val = {
                                        "userId":    this.userId,
                                        "message":   null,
                                        "clockedOn": true
                                    };
                                    this.resolveDeferredObservable(val);
                                    hideModal(this.sfeClockMultiModal.nativeElement);
                                    this.handleRefreshMultiClockState();
                                }
                            });
                        }
                    }
                }
            } else {
                if (this.clockState && this.clockState.transactType == 'I') {
                    // clock off
                    this.serverClockOff().subscribe(data => {
                        if (data.message) {
                            this.warningMessage = getVariMessage(this.lang, data.message);
                            this.failOnWarn = true;
                            showModal(this.sfeClockWarning.nativeElement);
                        } else {
                            let val = {
                                "userId":     this.userId,
                                "message":    "",
                                "clockedOff": true
                            };
                            this.resolveDeferredObservable(val);
                            hideModal(this.sfeClockMultiModal.nativeElement);
                            this.handleRefreshMultiClockState();
                        }
                    });
                } else {
                    // no need to clock off...
                    let val = {
                        "userId":     this.userId,
                        "message":    null,
                        "clockedOff": false
                    };
                    this.resolveDeferredObservable(val);
                    hideModal(this.sfeClockMultiModal.nativeElement);
                }
            }
        }
    }

    sfeClockHideWarning() {
        hideModal(this.sfeClockWarningWithGrid.nativeElement);
        hideModal(this.sfeClockWarning.nativeElement);
        if (this.failOnWarn) {
            let val = {
                "userId":  this.userId,
                "message": this.warningMessage
            };
            if (this.onFlag) {
                val["clockedOn"] = false;
            } else {
                val["clockedOff"] = false;
            }
            this.resolveDeferredObservable(val);
        }
    }

    getState(multiFlag?: any, fromMultiSfeClockOn?: any) {
        this.clockState = null;
        let params =  {};
        params["loginId"] = this.userId;
        params["businessUnit"] = this.userData.businessUnit;
        if (this.userData.businessUnitObj && this.userData.businessUnitObj.allowClockMultipleOp == 'T') {
            params["workOrder"] = this.sfeDomain.selectedWorkOrderData.workOrder;
            params["operationCode"] = this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode;
            params["stepOrder"] = this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : 0;
            params["stepOrderSub"] = this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : null;
        }

        return firstValueFrom(this.angularDataService.getSfeClockState(params)).then(data => {
            $log.info('getClockState: ', data);
            if (data.message) {
                this.warningMessage = getVariMessage(this.lang, data.message);
                this.failOnWarn = true;
                showModal(this.sfeClockWarning.nativeElement);
                return false;
            } else {
                this.clockState = data.clock;
                if (!fromMultiSfeClockOn) {
                    this.checkState(multiFlag);
                }
                return true;
            }
        });
    }

    setSfeDomain(domain) {
        this.sfeDomain = domain;
        this.sfeMultiClockScreenViewOnly = domain && ('userHasSkill' in domain) && !domain.userHasSkill;
    }

    setUserId(id) {
        this.userId = id;
    }

    openNcNumberFindForm() {
        this.formLoaded.nonconformance = true;
        setTimeout(() => {
            this.nonconformanceFindForm.showFindForm();
        }, 100);
    }

    nonconformanceFindFormGridClickOK(rowData) {
        this.ncNumber = rowData.ncnumber;
    }

    clockMulti(alreadyWarn, deferred?: Subject<DeferredReturnVal>) {
        this.doExtendChecks = this.doExtendChecks;
        if (deferred) {
            this.$deferredObservable = deferred;
        } 
        else {
            this.$deferredObservable = new Subject<DeferredReturnVal>();
        }
        this.sfeClockGridConfig = this.listGetGridConfig();
        this.updateGridColumns();
        this.loginid = "";
        this.password = "";
        this.confirmButtonDisabled = true;
        this.loginAuthenticated = "";
        this.canClockOffAnyUser = lodash.get(this, 'sfeDomain.sfePwAdmin.allowClockOffOtherUser', 'F') == 'T';
        this.externalApiEnabled = lodash.get(this, "userData.businessUnitObj.gBusinessUnitExt.sendLaborChargingDataExt", "F") == "T";
        if (this.isForExternalDataSend) {
            this.populateChargeTypeList();
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.angularDataService.getExtClockedInDataForCurrentLoggedInUser(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(getVariMessage(this.lang, data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.sfeClockGridData = data.externalClockData ? data.externalClockData : [];
                    this.openMultiClockModal();
                }
            });
        } else if (this.userData.businessUnitObj.activateTimeCharging != "T" || (this.userData.businessUnitObj.allowMultiTime != "T" && this.userData.businessUnitObj.allowClockMultipleOp != "T") ) {
            let val = {
                "userId":    null,
                "message":   null,
                "clockedOn": false
            };
            this.resolveDeferredObservable(val);
        } else if (!this.sfeDomain) {
            let t = this.lang.PROGRAM_ERROR;
            this.warningMessage = t.replace('%1%', 'Domain not provided for clock operation');
            this.failOnWarn = true;
            showModal(this.sfeClockWarning.nativeElement);
        } else {
            if (!alreadyWarn) {
                if (this.userData.businessUnitObj.activateTimeCharging == "T") {
                    this.clockMulti(true, this.$deferredObservable);
                } else {
                    this.messageDialogBoxService.show(this.lang.BEGIN_CHARGING_FOR_OPERATION, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.clockMulti(true, this.$deferredObservable);
                            } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                                let val = {
                                    "userId":    this.userId,
                                    "message":   null,
                                    "clockedOn": false
                                };
                                this.resolveDeferredObservable(val);
                            }
                        });
                }
            } else {
                let params = {
                    "businessUnit":              this.userData.businessUnit,
                    "workOrder":                 this.sfeDomain.selectedWorkOrderData.workOrder,
                    "operationCode":             this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode,
                    "stepOrder":                 this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : 0,
                    "stepOrderSub":              this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : null,
                    "allowViewAllWorkOrderTime": this.sfeDomain.sfePwAdmin.allowViewAllWorkOrderTime,
                    "loginId":                   this.userData.loginId
                };

                
                this.angularDataService.getClockedInForWOStep(params).subscribe( data => {
                    $log.info("getClockedInForWOStep result: ", data);
                    if ( data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        let val = {
                            "userId":  null,
                            "message": getVariMessage(this.lang, data.message)
                        };
                        this.resolveDeferredObservable(val);
                    } else {
                        this.sfeClockGridData = data.sfeClockData ? data.sfeClockData : [];
                        this.openMultiClockModal();
                    }
                });
            }
        }
        return this.$deferredObservable;
    }

    resolveDeferredObservable(val: DeferredReturnVal) {
        this.$deferredObservable.next(val);
        this.$deferredObservable.complete();
    }

    clockOn(multiFlag?: any) {
        if (multiFlag) {
            this.multiFlag = true;
        }
        this.onFlag = true;
        this.externalApiEnabled = lodash.get(this, "userData.businessUnitObj.gBusinessUnitExt.sendLaborChargingDataExt", "F") == "T";
        this.$deferredObservable = new Subject<DeferredReturnVal>();
        if (this.userData.businessUnitObj.activateTimeCharging != "T") {
            let val = {
                "userId":    this.userId,
                "message":   null,
                "clockedOn": false
            };
            this.resolveDeferredObservable(val);
        } else if (!this.sfeDomain) {
            let t = this.lang.PROGRAM_ERROR;
            this.warningMessage = t.replace('%1%', 'Domain not provided for clock operation');
            this.failOnWarn = true;
            showModal(this.sfeClockWarning.nativeElement);
        } else {
            this.doExtendChecks = this.doExtendChecks;
            this.getState(multiFlag);
        }
        return this.$deferredObservable;
    }

    clockOff() {
        this.onFlag = false;
        this.$deferredObservable = new Subject<DeferredReturnVal>();
        if (this.userData.businessUnitObj.activateTimeCharging != "T") {
            let val = {
                "userId":     this.userId,
                "message":    null,
                "clockedOff": false
            };
            this.resolveDeferredObservable(val);
        } else {
            this.getState();
        }
        return this.$deferredObservable;
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.sfeClockGridContainer, true); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 15
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('sfeClock onContentReady', e);
            superOnContentReady(e);
        };

        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                if (e.data && e.data.highlightGray) {
                    e.rowElement.style.background = '#bababa';
                    e.rowElement.classList.remove("dx-row-alt");
                }
            }
        };

        gridConfig.onCellPrepared = (e) => {
            $log.info('sfeClock onCellPrepared', e);
            if (e.rowType === "data" && e.column.type === 'selection' && e.data.highlightGray) {
                (e.cellElement as any).find('.dx-select-checkbox').dxCheckBox("instance").option("disabled", true);
                (e.cellElement as any).off();
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('sfeClock onSelectionChanged', e);
            if (e.selectedRowsData && e.selectedRowsData.length > 0 && e.selectedRowsData[0].loginid != this.loginid && this.userData.businessUnitObj.allowMultiTime == 'T') {
                this.loginid = e.selectedRowsData[0].loginid;
                this.loginChanged();
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns: Array<TipGridColumn> = [

            {
                "alignment": 'center',
                "dataField": 'loginid',
                "dataType":  'string',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'fullName',
                "dataType":  'string',
                "caption":   lang.NAME
            },
            {
                "alignment": 'center',
                "dataField": 'clockInOutTime',
                "dataType":  'datetime',
                "caption":   lang.CLOCK_IN_TIME
            },
            {
                "alignment":             'center',
                "dataField":             'timeChargeType',
                "dataType":              'string',
                "caption":               lang.CHARGE_TYPE,
                "calculateDisplayValue": (rowData) => {
                    if (rowData) {
                        return rowData.timeChargeType ? rowData.timeChargeType : 'L';
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'laborType',
                "dataType":  'string',
                "caption":   lang.LABOR_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'rejectDocument',
                "dataType":  'string',
                "caption":   lang.REJECTION_DOC
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "dataType":  'string',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "dataType":  'string',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "dataType":  'number',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "dataType":  'string',
                "caption":   lang.STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "dataType":  'string',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workShift',
                "dataType":  'string',
                "caption":   lang.WORK_SHIFT
            }

        ];

        return columns;
    }

    setFocusToBarcodeInput(id) {
        setTimeout(() => {
            document.getElementById('#' + id).focus();
        }, 50);
    }

    barCodeEntered(isMultiClock) {
        this.barCodeInput = "ok";
        this.barCodeInputChanged();
    }

    barCodeInputChanged(keyEvent?: any) {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            if (this.barCodeInput.toLowerCase() === 'ok') {
                this.sfeClockOnModalOK();
            } else if (this.barCodeInput.toLowerCase() === 'cancel') {
                this.sfeClockOnModalCancel();
            }
        }
    }

    populateChargeTypeList() {
        this.timeChargeType = "M";
        this.chargeTypeList = [
            {
                "value": "U",
                "label": "Lunch"
            },
            {
                "value": "B",
                "label": "Break"
            },
            {
                "value": "M",
                "label": "Misc"
            }
        ];
        if (this.sfeDomain.selectedWorkOrderData && this.sfeDomain.currentOperationInfo) {
            this.timeChargeType = "L";
            this.chargeTypeList.push({
                "value": "L",
                "label": "Labor"
            });
        }
    }

    clockInForExternalDataSend() {
        let params = {
            "isClockIn":         true,
            "businessUnit":      this.userData.businessUnit,
            "externalClockData": {
                "loginid":        this.loginid,
                "businessUnit":   this.userData.businessUnit,
                "transactType":   "I",
                "laborType":      this.laborType,
                "timeChargeType": this.timeChargeType,
                "workOrder":      this.sfeDomain.selectedWorkOrderData ? this.sfeDomain.selectedWorkOrderData.workOrder : null,
                "stepOrder":      this.sfeDomain.currentOperationInfo ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : null,
                "workCenter":     this.sfeDomain.currentOperationInfo ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.workCenter : null,
                "orgId":          this.sfeDomain.selectedWorkOrderData ? this.sfeDomain.selectedWorkOrderData.hostOrganization : null,
                "stepOrderSub":   this.sfeDomain.currentOperationInfo ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : null
            }
        };
        this.angularDataService.externalClockInOut(params).subscribe(data => {
            hideModal(this.sfeClockMultiModal.nativeElement);
            if (data.message) {
                this.messageDialogBoxService.show(getVariMessage(this.lang, data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    clockOffForExternalDataSend() {
        let rows = gridGetSelectedRowsDataAll(this.sfeClockGridContainer);
        if (rows && rows.length > 0) {
            let rowsToDeslect = [];
            for (let clockIndex in rows) {
                if (rows[clockIndex].loginid != this.loginid) {
                    rowsToDeslect.push(rows[clockIndex]);
                }
            }
            if (rowsToDeslect.length > 0) {
                let gridInstance = getGridInstance(this.sfeClockGridContainer);
                if (gridInstance) {
                    gridInstance.deselectRows(rowsToDeslect);
                    this.messageDialogBoxService.show(getVariMessage(this.lang, "ON_OR_MORE_LOGIN_ID_ARE_DIFFERENT"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                let params = {
                    "isClockIn":             false,
                    "externalClockDataList": rows,
                    "businessUnit":          this.userData.businessUnit
                };
                this.angularDataService.externalClockInOut(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(getVariMessage(this.lang, data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (data.message.includes("External Clock API Call Error")) {
                            this.markClockedOffRecords(rows);
                        }
                    } else {
                        this.markClockedOffRecords(rows);
                    }
                });
            }
        }
    }

    markClockedOffRecords(rows) {
        let gridInstance = getGridInstance(this.sfeClockGridContainer);
        if (gridInstance && rows) {
            gridInstance.deselectAll();
            for (let i = 0; i < rows.length; i++ ) {
                let index = this.sfeClockGridData.indexOf(rows[i]);
                if (index > -1) {
                    this.sfeClockGridData.splice(index, 1);
                }
            }
            gridInstance.refresh();
        }
    }

    updateGridColumns() {
        setTimeout(() => {
            let dataGrid = getGridInstance(this.sfeClockGridContainer);
            if (dataGrid) {
                let state = dataGrid.state();
                dataGrid.option("columns", this.getListGridColumns(this.lang));
                dataGrid.state(state);
                dataGrid.refresh();
            }
        }, 0);
    }

    runClockOn(userId: string, domain, userData, fromGroupManagement: boolean = false) {
        $log.info("performClockOn");
        if (fromGroupManagement) {
            //there is no requirement for clock on group managemnent
            return Promise.resolve({
                "userId":    this.userId,
                "message":   null,
                "clockedOn": false
            });
        }
        this.setSfeDomain(domain);
        this.setUserId(userId);
        this.userData = userData;
        if (this.userData.businessUnitObj.allowClockMultipleOp == 'T') {
            //Run multi
            return firstValueFrom(this.clockOn(true));
        } else {
            return firstValueFrom(this.clockOn());
        }
    }
    
    runClockOff(userId, domain, pageScope, fromGroupManagement) {
        $log.info("performClockOff");
        if (fromGroupManagement) {
            //there is no requirement for clock on group managemnent
            return Promise.resolve({
                "userId":    this.userId,
                "message":   null,
                "clockedOn": false
            });
        }
        this.setSfeDomain(domain);
        this.setUserId(userId);
        this.userData = pageScope.userData;
        return this.clockOff();
    }
    
    runMultiClock(userData, domain, isForExternalDataSend) {
        $log.info("runMultiClock");
        this.setSfeDomain(domain);
        this.userData = userData;
        this.isForExternalDataSend = isForExternalDataSend;
        return this.clockMulti(isForExternalDataSend);
    }
}

type DeferredReturnVal = {
    userId: string;
    message: string;
    clockedIn?: boolean;
    clockedOn?: boolean;
    clockedOff?: boolean;
}
