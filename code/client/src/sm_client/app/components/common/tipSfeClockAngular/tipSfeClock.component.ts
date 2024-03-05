// LINT_TAG B789967B56596ED38DB6608575DD4B9CAA991CB11C4D8B4E8EC458DCFE604F1A
'use strict';

import $log from 'hlog';
import lodash from 'lodash';
import { OnInit, AfterViewInit, Component, ElementRef, Input, ViewChild, Output, EventEmitter } from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { showModal, hideModal } from '../../../utils/htmlComponentUtils';
import { firstValueFrom } from '../../../utils/observableUtils';
import { getVariMessage, buildfailedOpCode } from '../../../utils/tipUtils';
import { Enums } from '../enums-angular';
import { TipTwoPaneFormComponent } from '../tipTwoPaneForm/tipTwoPaneForm.component';
import { NonconformanceFindFormComponent } from '../findFormAngular/nonconformanceFindForm/nonconformanceFindForm.component';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { Subject } from 'rxjs';
import { SfeClockOnOffResponseDTO } from '../../../common/dataservice/dto/sfeClockOnOffResponseDTO.model';
import { isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { UIRouter } from '@uirouter/angular';
import { Column } from 'devextreme/ui/data_grid';
import CheckBox from 'devextreme/ui/check_box';  
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';


@Component({
  selector: 'tip-sfe-clock',
  templateUrl: './tipSfeClock.html'
})
export class TipSfeClockComponent implements OnInit, AfterViewInit {
	@Input() lang: any;  // vari 
    @Output() refreshMultiClockState = new EventEmitter();
    @Output() startOperationIfNotStarted = new EventEmitter();
	@ViewChild('sfeClockOnModal', { static: false }) sfeClockOnModal: ElementRef;
	@ViewChild('sfeClockMultiModal', { static: false }) sfeClockMultiModal: ElementRef;
	@ViewChild('sfeClockWarning', { static: false }) sfeClockWarning: ElementRef;
	@ViewChild('sfeClockWarningWithGrid', { static: false }) sfeClockWarningWithGrid: ElementRef;
	@ViewChild('sfeClockYesNoModal', { static: false }) sfeClockYesNoModal: ElementRef;
	@ViewChild(TipTwoPaneFormComponent) twoPaneForm: TipTwoPaneFormComponent;
	@ViewChild('sfeClockGrid') sfeClockGrid: GridComponent;
    
    nonconformanceFindForm = new LazyLoadedChildHelper<NonconformanceFindFormComponent>();
	@ViewChild(NonconformanceFindFormComponent) set nonconformanceFindFormInit(element: NonconformanceFindFormComponent) {
        this.nonconformanceFindForm.componentSetter(element);
    }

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
    sfeClockGridOldData: any = [];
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
    fromAppHeader: boolean;
    currentWorkOrderChargesOnly: boolean;
    currentWorkOrderChargesOnlyViewOnly: boolean;
    uiRouter: UIRouter;
    fromGroupManagement: any;
    multipleStepClockState: any;
    selectedStepInSfeClockModalGrid: any[];
    operationStepInfo: any;
    operationInfo: any;
    workOrderInfo: any;
    hasSelectedWorkOrder: boolean;

	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter) {
        this.angularDataService = angularDataService;
		this.angularDataService = angularDataService;
		this.messageDialogBoxService = messageDialogBoxService;
        this.userData = angularDataService.getUser().getUserData();
        this.uiRouter = uiRouter;
    }
    
    ngOnInit(): void {
        this.enums = new Enums();
        this.formLoaded = {
            "nonconformance": false
        }
        this.multiClockedInPendingData = [];
        this.fromAppHeader = false;
        this.sfeClockGridContainer = "sfeClockGridContainer";
        this.incompleteOpCodeGridId = "incompOpGridContainerSfeClock";
        this.hasSelectedWorkOrder = (this.sfeDomain?.selectedWorkOrderData?.workOrder ? true : false);
        this.sfeMultiClockScreenViewOnly = (this.sfeDomain?.selectedWorkOrderData?.workOrder ? false : true);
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
            
            let priorOpCompleted = this.priorStepOrdersIncomplete(this.sfeDomain.currentOperationInfo.woOperationStepRecord, this.sfeDomain.originalOperationGridData);
            if (this.sfeDomain.currentOperationInfo.operation && this.sfeDomain.currentOperationInfo.operation.preventIfPriorIncomplete == "T" && priorOpCompleted != null) {
                this.warningMessage = this.lang[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE;
                this.getOpCodeFailiedDataGridConfig("incompOpGridContainerSfeClock");
                ($("#incompOpGridContainerSfeClock") as any ).dxDataGrid({
                    "dataSource": {
                        "store": {
                            "data": this.failedOpCodeList
                        }
                    }
                });
                showModal(this.sfeClockWarningWithGrid.nativeElement);
            } else {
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
                        this.refreshMultiClockState.emit();
                        this.resolveDeferredObservable(val);
                    }
                });
                this.setFocusToBarcodeInput("barCodeInput");
            }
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
                            "title":        this.lang[0].ALLOCATED_SN_FROM_WO,
                            "itemOneTitle": this.lang[0].PART_NUMBER,
                            "itemOne":      this.sfeDomain.selectedWorkOrderData.partNumber,
                            "itemTwoTitle": this.lang[0].WORK_ORDER,
                            "itemTwo":      this.sfeDomain.selectedWorkOrderData.workOrder,
                            "leftTitle":    this.lang[0].UNASSIGNED,
                            "leftItems":    this.unassigned,
                            "rightTitle":   this.lang[0].ASSIGNED,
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
                        this.warningMessage = this.lang[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE;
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
                "caption":   this.lang[0].STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": "stepOrderSub",
                "caption":   this.lang[0].SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": "stepOrderDesc",
                "caption":   this.lang[0].STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": "operationCode",
                "caption":   this.lang[0].OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": "operationCodeDesc",
                "caption":   this.lang[0].OPERATION_CODE_DESC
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
                                "caption":   this.lang[0].SERIAL_NUMBER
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
                    this.warningMessage = this.lang[0].WARN_PREVENT_PRIOR_SERIALIZED_SIMPLE;
                    this.failOnWarn = true;
                    this.failedOpCodeGridData = data.failedOpList;
                    showModal(this.sfeClockWarningWithGrid.nativeElement);
                } else {
                    if (this.sfeDomain.currentOperationInfo.operation.warnOfOpenNc == "T" && (data.openNcList.length > 0)) {
                        this.warningMessage = this.lang[0].WARN_MSG_WHEN_OPEN_NC.replace("%1%", data.openNcList.toString());
                        this.ynBranch = 'WarnClockOn';
                        showModal(this.sfeClockYesNoModal.nativeElement);
                    } else if (this.sfeDomain.currentOperationInfo.operation.allowProWOpennc == "F" && (data.openNcList.length > 0)) {
                        this.warningMessage = this.lang[0].ALLOW_PROCESS_WHEN_OPEN_NC_MSG.replace("%1%", data.openNcList.toString());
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
        if (this.sfeDomain.currentOperationInfo || this.sfeDomain.originalOperationGridData) {
            return response;
        }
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

        if(this.fromAppHeader) {
            this.currentWorkOrderChargesOnly = false;
            this.currentWorkOrderChargesOnlyViewOnly = true;
            if(!this?.uiRouter?.globals?.current?.name.includes('app.shopfloorexecution')) {
                this.currentWorkOrderChargesOnlyViewOnly = true;
            } else {
                if(this.sfeDomain.selectedWorkOrderData && this.sfeDomain.selectedWorkOrderData.workOrder) {
                    this.currentWorkOrderChargesOnly = true;
                    this.currentWorkOrderChargesOnlyViewOnly = false;
                }
            }
        }


        if (this.sfeDomain.currentOperationInfo && this.sfeDomain.currentOperationInfo.operation && this.sfeDomain.currentOperationInfo.operation.reworkStep == "T") {
            this.laborType = "REW";
            this.isNcNumberDisabled = false;
            this.laborTypeDisable = true;
        }
        showModal(this.sfeClockMultiModal.nativeElement);
    }

    sfeClockMultiOn() {
        $log.info("sfeClockMultiOn");
        if (this.timeChargeType == 'L' && !this.validateLessSerialOnSelectedWorkOrderBeforeClockingOn() && !this.fromGroupManagement) {
            return;
        }
        if (this.checkAuthenticationMulti()) {
            this.angularDataService.getCurrentDBTime()
                .subscribe(data => this.insertNewClockedInRecordInGrid(data.currentDate));
        }
    }

    validateClockMultiOn(newRecord) {
        const existingRecord = this.sfeClockGridData
            .find(timeEntry => timeEntry.loginid == this.loginid && (timeEntry.transactType == 'I' || timeEntry.modified)
                && newRecord.workOrder == timeEntry.workOrder && newRecord.stepOrder == timeEntry.stepOrder && newRecord.stepOrderSub == timeEntry.stepOrderSub);
        if (existingRecord) {
            if (!this.fromGroupManagement) {
                this.messageDialogBoxService
                    .show(getVariMessage(this.lang, "ALREADY_CLOCKED_ON_OR_UNCONFIRMED_CHANGE_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            return false;
        }
        return true;
    }

    getNewClockRec(currentDateTime, wORelatedData, stepOrderRealtedData) {
        let newRecord = this.newClockRec(currentDateTime, wORelatedData, stepOrderRealtedData);
        newRecord["modified"] = true;
        newRecord["loginid"] = this.loginid;
        newRecord["onFlag"] = true;
        return newRecord;
    }

    validateNewClockDataAndAddToGrid(newRecord) {
        if (this.validateClockMultiOn(newRecord)) {
            this.sfeClockGridData.push(newRecord);
            this.sfeClockGridOldData.push(newRecord);
            this.confirmButtonDisabled = false;
        }
    }

    insertNewClockedInRecordInGrid(currentDateTime) {
        if (this.fromGroupManagement) {
            let groupManagementGridData = this.sfeDomain.groupManagementWoGridData;
            for ( let i = 0; i < groupManagementGridData.length; i++ ) {
                let newRecord = this.getNewClockRec(currentDateTime, groupManagementGridData[i], groupManagementGridData[i]);
                this.validateNewClockDataAndAddToGrid(newRecord);
            }
            this.confirmButtonDisabled = !(this.sfeClockGridData.length > 0);
        } else {
            let newRecord = this.getNewClockRec(currentDateTime, 
                this.sfeDomain?.selectedWorkOrderData ? this.sfeDomain.selectedWorkOrderData : null, 
                this.sfeDomain?.currentOperationInfo?.woOperationStepRecord ? this.sfeDomain.currentOperationInfo.woOperationStepRecord : null);
            if (this.isForExternalDataSend) {
                newRecord.timeChargeType = this.timeChargeType;
                if (this.timeChargeType == "L") {
                    let nullableColumns = [ "stepOrder", "stepOrderSub" ];
                    nullableColumns.forEach(column => newRecord[column] = newRecord[column] == 0 ? null : newRecord[column]);
                } else {
                    this.clearFieldsForNonLaborChargeType(newRecord);
                }
            }
            this.validateNewClockDataAndAddToGrid(newRecord);
        }
    }

    clearFieldsForNonLaborChargeType(newRecord) {
        const fieldsNeedToBeNull = [ "stepOrder", "stepOrderSub", "workOrder", "orgId" ];
        fieldsNeedToBeNull.forEach(key => newRecord[key] = null);
        newRecord.stepOrderSub = 0;
    }

    sfeClockMultiOff() {
        $log.info("sfeClockMultiOff");
        let rows = this.sfeClockGrid?.getGridInstance().getSelectedRowsData();
        if (rows.length && this.validateClockMultiOff(rows)) {
            rows.forEach(row => {
                row.transactType = "O";
                row.onFlag = false;
                row.highlightGray = true;
                row.modified = true;
            });

            let gridInstance = this.sfeClockGrid?.getGridInstance();
            if ( gridInstance ) {
                gridInstance.clearSelection();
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
            let gridInstance = this.sfeClockGrid?.getGridInstance();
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

    getModifiedClockOnLaborDataList() {
        return this.sfeClockGridData.filter(row => row.modified && row.onFlag && row.timeChargeType === 'L');
    }

    getModifiedClockOnNonLaborDataList() {
        return this.sfeClockGridData.filter(row => row.modified && row.onFlag && row.timeChargeType != 'L');
    }

    getModifiedClockOffDataList() {
        return this.sfeClockGridData.filter(row => row.modified && !row.onFlag);
    }

    getModifiedClockOffLaborDataList() {
        return this.sfeClockGridData.filter(row => row.modified && !row.onFlag && row.timeChargeType === 'L');
    }

    getModifiedClockOffNonLaborDataList() {
        return this.sfeClockGridData.filter(row => row.modified && !row.onFlag && row.timeChargeType != 'L');
    }

    sfeMultiClockSaveForExternal() {
        const externalClockInDataList = this.getModifiedClockOnNonLaborDataList();
        const externalClockOutDataList = this.getModifiedClockOffNonLaborDataList();
        if (lodash.isEmpty(externalClockInDataList)
            && lodash.isEmpty(externalClockOutDataList)) {
            return Promise.resolve(false);
        }
        let params = {
            "externalClockInDataList":  externalClockInDataList,
            "externalClockOutDataList": externalClockOutDataList,
            "businessUnit":             this.userData.businessUnit,
            "loginAuthenticated":       this.loginAuthenticated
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
            "sfeClockList": clockedOffRecords,
            "loginAuthenticated": this.loginAuthenticated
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
        const clockInDataList = this.getModifiedClockOnLaborDataList();
        const clockOutDataList = this.getModifiedClockOffLaborDataList();
        if (clockOutDataList.length &&
             !await this.sfeMultiClockSaveInternalClockOffRecords(clockOutDataList)) {
            return false;
        }
        if (!this.fromGroupManagement) {
            if (clockInDataList.length) {
                const noError = await this.getState(true, true);
                if (noError) {
                    this.sfeMultiClockProcessInternalClockInBeforeSave(clockInDataList);
                }
                return false;
            } else {
                let stepListToGetClockState = [];
                let groupManagementGridData = this.sfeDomain.groupManagementWoGridData ? this.sfeDomain.groupManagementWoGridData : [];
                let tempSelectedStepInSfeClockModalGrid = this.selectedStepInSfeClockModalGrid;
                for ( let i = 0 ; i < groupManagementGridData.length; i++ ) {
                    let isRowSelected = tempSelectedStepInSfeClockModalGrid.find(item => {
                        return this.areStepsEqual(item, groupManagementGridData[i]);
                    });
                    if (!isRowSelected) {
                        continue;
                    }
                    tempSelectedStepInSfeClockModalGrid = tempSelectedStepInSfeClockModalGrid.filter(row => {
                        return !this.areStepsEqual(row, groupManagementGridData[i]);
                    });
                    if (this.userData.businessUnitObj?.gBusinessUnitExt?.prvntNonHostStepLaborChrg == 'T' && groupManagementGridData[i].fromHost != 'T') {
                        this.messageDialogBoxService.show(this.couldNotClockOntoNonHostWarningMessage(groupManagementGridData[i]), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        stepListToGetClockState.push(groupManagementGridData[i]);
                    }
                }
                const noError = await this.getClockStateForAllRow(stepListToGetClockState);
                if (noError) {
                    let stepListToClockIn = [];
                    this.onlyProcessNotClockedInSteps(stepListToGetClockState, stepListToClockIn);
                }
                return false;
            }
        }
        return true;
    }

    onlyProcessNotClockedInSteps(stepListToGetClockState, stepListToClockIn, index = 0) {
        let alreadyHaveClockedInRecord = false;
        if (index == stepListToGetClockState.length) {
            if (stepListToClockIn.length) {
                this.sfeClockInFromGroupManagement(stepListToClockIn, stepListToGetClockState);
            } else {
                hideModal(this.sfeClockMultiModal.nativeElement);
                this.handleRefreshMultiClockState();
            }
            
            return;
        }
        lodash.forEach(this.multipleStepClockState, row => {
            if (this.areStepsEqual(row.clock, stepListToGetClockState[index]) && row.clock.transactType === 'I') {
                alreadyHaveClockedInRecord = true;
            }
        });
        if (alreadyHaveClockedInRecord) {
            this.messageDialogBoxService.show(this.couldNotClockOntoAlreadyClockedInStep(stepListToGetClockState[index]), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.onlyProcessNotClockedInSteps(stepListToGetClockState, stepListToClockIn, index + 1);
            });
        } else {
            stepListToClockIn.push(lodash.find(this.selectedStepInSfeClockModalGrid, data => {
                return this.areStepsEqual(data, stepListToGetClockState[index]) && data.modified && data.onFlag && data.timeChargeType === 'L';
            }));
            this.onlyProcessNotClockedInSteps(stepListToGetClockState, stepListToClockIn, index + 1);
        }
    }

    areStepsEqual(firstStep, secondStep, ignoreBusinessUnit = false) {
        return firstStep && secondStep && firstStep.workOrder === secondStep.workOrder && firstStep.operationCode === secondStep.operationCode
            && (firstStep.stepOrder ? firstStep.stepOrder : 0) === (secondStep.stepOrder ? secondStep.stepOrder : 0)
            && (firstStep.stepOrderSub ? firstStep.stepOrderSub : null) === (secondStep.stepOrderSub ? secondStep.stepOrderSub : null)
            && (ignoreBusinessUnit || firstStep.businessUnit === secondStep.businessUnit);
    }

    checkStepsEqualWithoutBuOpCode(firstStep, secondStep) {
        return firstStep && secondStep && firstStep.workOrder === secondStep.workOrder
            && (firstStep.stepOrder ? firstStep.stepOrder : 0) === (secondStep.stepOrder ? secondStep.stepOrder : 0)
            && (firstStep.stepOrderSub ? firstStep.stepOrderSub : null) === (secondStep.stepOrderSub ? secondStep.stepOrderSub : null);
    }

    getClockStateForAllRow(stepListToGetClockState) {
        let paramsList = [];
        for ( let i = 0; i < stepListToGetClockState.length; i++ ) {
            let object: any =  {};
            object.loginId = this.userData.loginId;
            object.businessUnit = this.userData.businessUnit;
            object.workOrder = stepListToGetClockState[i].workOrder;
            object.operationCode = stepListToGetClockState[i].operationCode;
            object.stepOrder = stepListToGetClockState[i].stepOrder ? stepListToGetClockState[i].stepOrder : 0;
            object.stepOrderSub = stepListToGetClockState[i].stepOrderSub ? stepListToGetClockState[i].stepOrderSub : null;
            paramsList.push(object);
        }
        let param = {
            "sfeClockMultipleStep": paramsList
        };

        let self = this;
        return this.angularDataService.getClockStateForMultipleStep(param).subscribe(data => {
            $log.info('getClockState: ', data);
            if (data.message) {
                self.warningMessage = getVariMessage(this.lang, data.message);
                self.failOnWarn = true;
                showModal(this.sfeClockWarning.nativeElement);
                return false;
            } else {
                self.multipleStepClockState = data.sfeClockStateForMultipleStepList;
                return true;
            }
        });
    }

    sfeMultiCLockSaveForInternalSingleClockIn(sfeClock): Promise<{clockedOnOperationStatus: string, message: string}> {
        let params = {
            "sfeClock":       sfeClock,
            "gWorkOrderStep": this.getGWorkOrderStepForRequest((this.sfeDomain?.selectedWorkOrderData ? this.sfeDomain.selectedWorkOrderData: null), 
                (this.sfeDomain?.currentOperationInfo?.woOperationStepRecord ? this.sfeDomain.currentOperationInfo.woOperationStepRecord : null)),
            "loginAuthenticated": this.loginAuthenticated
        };

        return firstValueFrom(this.angularDataService.saveClockOnClockOffData(params)).then(data => {
            let clockedOnOperationStatus = null;
            let message = data.message;
            if (data.message) {
                message = data.message;
            } else {
                if (data.clockedOnOperationStatusChanged
                    && data.clockedOnOperationStatus
                    && ( data.clockedOnOperation == (this.sfeDomain?.currentOperationInfo?.woOperationStepRecord?.operationCode ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode : null))) {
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

    async sfeClockInForMultipleStep(clockInDataList, selectedRowGroupManagementDataList) {
        let paramsList = [];
        for ( let i = 0; i < selectedRowGroupManagementDataList.length; i++ ) {
            let sfeClock = clockInDataList.find(item => {
                return this.areStepsEqual(item, selectedRowGroupManagementDataList[i]);
            });
            if (sfeClock) {
                let params = {
                    "sfeClock":           sfeClock,
                    "gWorkOrderStep":     this.getGWorkOrderStepForRequest(selectedRowGroupManagementDataList[i], selectedRowGroupManagementDataList[i]),
                    "loginAuthenticated": this.loginAuthenticated
                };
                paramsList.push(params);
            }
        }
        let params = {
            "multipleClockOnClockOffDataList": paramsList
        };

        let data: any = await this.angularDataService.saveMultipleClockOnClockOffData(params);
        let clockOnClockOffDataList = data?.sfeClockMultipleOnOffDataList;
        let message = data?.message;
        return { message, clockOnClockOffDataList };
    }

    async sfeClockInFromGroupManagement(clockInDataList, selectedRowGroupManagementData) {
        if (clockInDataList == null) {
            clockInDataList = [];
        }
        let responses = await this.sfeClockInForMultipleStep(clockInDataList, selectedRowGroupManagementData);
        let message = null;
        if (responses.message) {
            this.messageDialogBoxService.show(getVariMessage(this.lang, message), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                hideModal(this.sfeClockMultiModal.nativeElement);
                if (this.$deferredObservable) {
                    let val = {
                        "userId":    this.userId,
                        "message":   getVariMessage(this.lang, message),
                        "clockedIn": false
                    };
                    this.resolveDeferredObservable(val);
                }
            });
            return;
        }
        responses.clockOnClockOffDataList.forEach(element => {
            if (element.message) {
                message = this.concatMessage(message, getVariMessage(this.lang, element.message));
            } else {
                if (element.updatedSfeClockData) {
                    let sfeClock = clockInDataList.find(item => {
                        return this.areStepsEqual(item, element.updatedSfeClockData);
                    });
                    if (sfeClock) {
                        lodash.merge(sfeClock, element.updatedSfeClockData);
                        sfeClock.modified = false;
                        delete sfeClock.onFlag;
                    }
                }
            }
        });
        if (message) {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {});
        }
        hideModal(this.sfeClockMultiModal.nativeElement);
        this.confirmButtonDisabled = true;
        if (this.$deferredObservable) {
            const userId = clockInDataList.length > 0 ? clockInDataList[0].loginid : this.userId;
            let val = {
                "userId": userId,
                "message": message,
                "clockedIn": true // currenlty there is no use. so we are set clockedIn as true.If need to use then change logically if needed
            };
            this.resolveDeferredObservable(val);
        }
    }

    concatMessage(prevMessage, newMessage) {
        if (!prevMessage) {
            return newMessage;
        } else {
            return prevMessage + '\n\n' + newMessage;
        }
    }


    sfeMultiClockSaveAllInternalClockInRecord(clockInDataList) {
        if (clockInDataList == null) {
            clockInDataList = [];
        }
        let promises = clockInDataList.map(sfeClock => this.sfeMultiCLockSaveForInternalSingleClockIn(sfeClock));
        return Promise.all(promises)
            .then(responses => {
                const clockedOnOperationStatus = responses.map(r => r.clockedOnOperationStatus).reduce((previous, current) => current == null ? previous : current,
                    null);
                const message = responses.map(r => r.message).reduce((previous, current) => current == null ? previous : current,
                    null);
                if (clockedOnOperationStatus) {
                    if (this.startOperationIfNotStarted) {
                        this.startOperationIfNotStarted.emit();
                    }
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
            this.userData.businessUnitObj?.allowClockMultipleOp == 'T' ||
            this.sfeDomain.offClockOffWarn ||
            (!alreadyHaveClockedInRecord && !this.doExtendChecks)) {
            this.sfeMultiClockSaveAllInternalClockInRecord(clockInDataList);
        } else if (alreadyHaveClockedInRecord) {
            this.ynBranch = 'CheckClockOffMulti';
            let t = this.lang[0].CLOCK_OFF_WARNING_MSG;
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
        hideModal(this.sfeClockOnModal.nativeElement);
        let priorOpCompleted = this.priorStepOrdersIncomplete(lodash.get(this, "sfeDomain.currentOperationInfo.woOperationStepRecord", null), lodash.get(this, "sfeDomain.originalOperationGridData", []));
        if (!this.fromGroupManagement && this.sfeDomain.currentOperationInfo &&
            this.sfeDomain.currentOperationInfo.operation &&
            this.sfeDomain.currentOperationInfo.operation.preventIfPriorIncomplete == "T" && priorOpCompleted != null) {
            this.warningMessage = this.lang[0].WARN_COMPLETE_PRIOR_OPERATION_SIMPLE;
            this.getOpCodeFailiedDataGridConfig("incompOpGridContainerSfeClock");
            ($("#incompOpGridContainerSfeClock") as any ).dxDataGrid({
                "dataSource": {
                    "store": {
                        "data": this.failedOpCodeList
                    }
                }
            });
            showModal(this.sfeClockWarningWithGrid.nativeElement);
        } else {
            const clockedInRecords = this.getModifiedClockOnDataList().length;
            let clockDataSavePromises = [];

            if (this.isForExternalDataSend) {
                //from application header clock button
                clockDataSavePromises.push(this.sfeMultiClockSaveForInternal());
                if (this.userData.businessUnitObj?.gBusinessUnitExt.sendLaborChargingDataExt == 'T') {
                    clockDataSavePromises.push(this.sfeMultiClockSaveForExternal());
                }
            } else {
                clockDataSavePromises.push(this.sfeMultiClockSaveForInternal());
            }
            Promise.all(clockDataSavePromises).then(reloads => {
                let reloadClockGrid = false;
                reloads.forEach(reload => reloadClockGrid = reloadClockGrid || reload);
                if (reloadClockGrid) {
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
                if(this.fromAppHeader) {
                    let params = {
                        "businessUnit": this.userData.businessUnit,
                        "loginId": this.loginAuthenticated
                    };
                    this.angularDataService.getExtClockedInDataForCurrentLoggedInUser(params).subscribe(result => {
                        let data = result;
                        if (data.message) {
                            this.messageDialogBoxService.show(getVariMessage(this.lang, data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.sfeClockGridData = data.externalClockData ? data.externalClockData : [];
                            if(data.sfeClockData) {
                                this.sfeClockGridData = this.sfeClockGridData.concat(data.sfeClockData);
                            }
                            this.sfeClockGridOldData = lodash.cloneDeep(this.sfeClockGridData);
                            this.applyFilterToSfeClockData();
                            let gridInstance = this.sfeClockGrid?.getGridInstance();
                            gridInstance.refresh();
                        }
                    });
                } else {
                    this.loginAuthenticated = data.loginId;
                    let params = {
                        "workOrderStepOrderStepOrderSubList": this.getWOstepOrderStepOrderSubList(),
                        "businessUnit":                       this.userData.businessUnit,
                        "operationCode":                      this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode,
                        "allowViewAllWorkOrderTime":          this.sfeDomain.sfePwAdmin.allowViewAllWorkOrderTime,
                        "loginId":                            this.loginAuthenticated
                    };
    
                    let self = this;
                    this.angularDataService.getClockedInForWOStep(params).subscribe( result => {
                        $log.info("getClockedInForWOStep result: ", result);
                        let data = result;
                        if ( data.message) {
                            self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                            let val = {
                                "userId":  null,
                                "message": getVariMessage(this.lang, data.message)
                            };
                        } else {
                            self.sfeClockGridData = data.sfeClockData ? data.sfeClockData : [];
                            self.setDefaultTimeChargeTypeForSfeClock(self.sfeClockGridData);
                            let gridInstance = this.sfeClockGrid?.getGridInstance();
                            gridInstance.refresh();
                        }
                    });
                }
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

        if(this.fromAppHeader) {
            this.currentWorkOrderChargesOnly = false;
            if(!this?.uiRouter?.globals?.current?.name.includes('app.shopfloorexecution')) {
                this.currentWorkOrderChargesOnlyViewOnly = true;
            } else {
                if(this.sfeDomain.selectedWorkOrderData && this.sfeDomain.selectedWorkOrderData.workOrder) {
                    this.currentWorkOrderChargesOnly = true;
                    this.currentWorkOrderChargesOnlyViewOnly = false;
                }
            }
        }
        
        if (this.sfeDomain.currentOperationInfo.operation && this.sfeDomain.currentOperationInfo.operation.reworkStep == "T") {
            this.laborType = "REW";
            this.isNcNumberDisabled = false;
            this.laborTypeDisable = true;
        }
        showModal(this.sfeClockOnModal.nativeElement);
        this.setFocusToBarcodeInput("barCodeInputSfeClockOnModal");
    }

    newClockRec(currentDateTime?: any, wORelatedData?: any, stepOrderRealtedData?: any) {
        let sfeClock = {
            "clockSn":        0,
            "loginid":        this.userId,
            "workOrder":      wORelatedData ? wORelatedData.workOrder : null,
            "operationCode":  stepOrderRealtedData ? stepOrderRealtedData.operationCode : null,
            "timeChargeType": "L",
            "orgId":          wORelatedData ? wORelatedData.hostOrganization : null,
            "transactType":   "I",
            "stepOrder":      stepOrderRealtedData ? stepOrderRealtedData.stepOrder : 0,
            "stepOrderSub":   stepOrderRealtedData ? stepOrderRealtedData.stepOrderSub : 0,
            "workCenter":     stepOrderRealtedData ? stepOrderRealtedData.workCenter : null,
            "clockInOutTime": currentDateTime ? currentDateTime : null,
            "businessUnit":   this.userData.businessUnit,
            "laborType":      isNullOrEmptyZeroAsNotNull(this.laborType) ? "REG" : this.laborType,
            "rejectDocument": this.ncNumber,
            "deptNum":        stepOrderRealtedData ? stepOrderRealtedData.deptCode : null,
        };
        return sfeClock;
    }

    getGWorkOrderStepForRequest(wORelatedData, stepOrderRealtedData) {
        return {
            "workOrder":       wORelatedData?.workOrder ? wORelatedData.workOrder : null,
            "operationStatus": stepOrderRealtedData?.operationStatus ? stepOrderRealtedData.operationStatus : null,
            "whoModifiedStep": this.loginid,
            "stepOrder":       stepOrderRealtedData?.stepOrder ? stepOrderRealtedData.stepOrder : 0,
            "stepOrderSub":    stepOrderRealtedData?.stepOrderSub ? stepOrderRealtedData.stepOrderSub : 0,
            "businessUnit":    this.userData.businessUnit,
            "routeRev":        stepOrderRealtedData?.routeRev ? stepOrderRealtedData.routeRev : 0,
            "mfgQty":          null,
            "partNumber":      wORelatedData?.partNumber ? wORelatedData.partNumber : null,
            "operationCode":   stepOrderRealtedData?.operationCode ? stepOrderRealtedData.operationCode : null
        };
    }

    serverClockOn() {
        $log.info("serverClockOn");
        if (this.sfeDomain.selectedWorkOrderData && this.sfeDomain.selectedWorkOrderData.workOrder && this.sfeDomain.currentOperationInfo.woOperationStepRecord && this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode) {
            let sfeClock = this.newClockRec(null, this.sfeDomain.selectedWorkOrderData, this.sfeDomain.currentOperationInfo.woOperationStepRecord);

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
                        this.clockState = data.updatedSfeClockData;
                        this.removeClockedOffDataFromPendingList(this.clockState);
                        this.sfeMultiClockProcessInternalClockInBeforeSave(this.multiClockedInPendingData, true);
                    }
                });
                break;
            default:
                $log.info("default on sfeClockYesNoYes switch, should never get here...");
                break;
        }
    }

    removeClockedOffDataFromPendingList(removedClock) {
        if (this.multiClockedInPendingData && this.multiClockedInPendingData.length && removedClock) {
            this.multiClockedInPendingData = this.multiClockedInPendingData.filter((currentClock) => {
                return !(removedClock.loginid == currentClock.loginid &&
                    removedClock.workOrder == currentClock.workOrder &&
                    removedClock.stepOrder == currentClock.stepOrder &&
                    removedClock.stepOrderSub == currentClock.stepOrderSub
                );
            });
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
        if (gridData != null) {
            let correspondingOperationGridRecord = this.findCorrespondingGridRecord(gridData, selectedStep);
            if (correspondingOperationGridRecord) {
                correspondingOperationGridRecord.operationStatus = selectedStep.operationStatus;
            }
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
        if (this.refreshMultiClockState && !this.fromGroupManagement) {
            this.refreshMultiClockState.emit();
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
                        let t = this.lang[0].CLOCK_OFF_WARNING_MSG;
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
                    let t = this.lang[0].CLOCK_OFF_WARNING_MSG;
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
                            if (this.userData.businessUnitObj?.allowClockMultipleOp == 'T') {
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
                                let t = this.lang[0].CLOCK_OFF_WARNING_MSG;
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

    getState(multiFlag?: any, fromMultiSfeClockOn?: any, groupManagementInfo?: any) {
        this.clockState = null;
        let params =  {};
        params["loginId"] = this.userId;
        params["businessUnit"] = this.userData.businessUnit;
        if (this.userData.businessUnitObj && this.userData.businessUnitObj.allowClockMultipleOp == 'T') {
            params["workOrder"] = groupManagementInfo ? groupManagementInfo.workOrder : 
            (this.sfeDomain?.selectedWorkOrderData?.workOrder ? this.sfeDomain.selectedWorkOrderData.workOrder : null);
            params["operationCode"] = groupManagementInfo ? groupManagementInfo.operationCode : 
            (this.sfeDomain?.currentOperationInfo?.woOperationStepRecord?.operationCode ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode : null );
            params["stepOrder"] = groupManagementInfo ? ( groupManagementInfo.stepOrder ? groupManagementInfo.stepOrder : 0 )
                : (this.sfeDomain?.currentOperationInfo?.woOperationStepRecord?.stepOrder ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : 0);
                params["stepOrderSub"] = groupManagementInfo ? (groupManagementInfo.stepOrderSub ? groupManagementInfo.stepOrderSub : null)
                : (this.sfeDomain?.currentOperationInfo?.woOperationStepRecord?.stepOrderSub ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : null);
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
        this.nonconformanceFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    nonconformanceFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0 && rowData[0].ncnumber) {
            this.ncNumber = rowData[0].ncnumber;
        }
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
                    if(data.sfeClockData) {
                        this.sfeClockGridData = this.sfeClockGridData.concat(data.sfeClockData);
                    }
                    this.sfeClockGridOldData = lodash.cloneDeep(this.sfeClockGridData);
                    this.openMultiClockModal();
                    this.applyFilterToSfeClockData();
                }
            });
        } else if (this.userData.businessUnitObj?.activateTimeCharging != "T" || (this.userData.businessUnitObj?.allowMultiTime != "T" && this.userData.businessUnitObj?.allowClockMultipleOp != "T") ) {
            let val = {
                "userId":    null,
                "message":   null,
                "clockedOn": false
            };
            this.resolveDeferredObservable(val);
        } else if (!this.sfeDomain) {
            let t = this.lang[0].PROGRAM_ERROR;
            this.warningMessage = t.replace('%1%', 'Domain not provided for clock operation');
            this.failOnWarn = true;
            showModal(this.sfeClockWarning.nativeElement);
        } else {
            if (!alreadyWarn) {
                if (this.userData.businessUnitObj?.activateTimeCharging == "T") {
                    this.clockMulti(true, this.$deferredObservable);
                } else {
                    this.messageDialogBoxService.show(this.lang[0].BEGIN_CHARGING_FOR_OPERATION, this.enums.MESSAGE_DIALOG_BOX.YESNO)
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
                    "workOrderStepOrderStepOrderSubList": this.getWOstepOrderStepOrderSubList(),
                    "businessUnit":                       this.userData.businessUnit,
                    "allowViewAllWorkOrderTime":          this.sfeDomain.sfePwAdmin.allowViewAllWorkOrderTime,
                    "loginId":                            this.userData.loginId,
                    "operationCode":                      this.fromGroupManagement ? 
                    (this.sfeDomain?.groupManagementWoGridData[0]?.operationCode ? this.sfeDomain.groupManagementWoGridData[0].operationCode : null) :
                    (this.sfeDomain?.currentOperationInfo?.woOperationStepRecord?.operationCode ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationCode : null),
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
                        if (this.fromGroupManagement) {
                            if (this.checkAllStepsAreClockdIn(params, data.sfeClockData)) {
                                this.setDataToClockGridAndOpenMultiClockModal(data.sfeClockData);
                            } else {
                                let warningMessage = getVariMessage(this.lang, "CLOCK_ONTO_ALL_STEPS_WITHIN_THIS_GROUP");
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                    .then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            this.setDataToClockGridAndOpenMultiClockModal(data.sfeClockData);
                                        } else {
                                            let val = {
                                                "userId":    null,
                                                "message":   null,
                                                "clockedOn": false
                                            };
                                            this.resolveDeferredObservable(val);
                                        }
                                    });
                            }
                        } else {
                            this.setDataToClockGridAndOpenMultiClockModal(data.sfeClockData);
                        }
                    }
                });
            }
        }
        return this.$deferredObservable;
    }

    setDefaultTimeChargeTypeForSfeClock(sfeClockGridData) {
        if (!lodash.isEmpty(sfeClockGridData)) {
            sfeClockGridData.forEach(clockData => {
                clockData.timeChargeType = 'L';
            });
        }
    }

    checkAllStepsAreClockdIn(fromParams, clockedInStepList) {
        clockedInStepList = clockedInStepList ? clockedInStepList : [];
        let allStepsAreClockdIn = true;
        fromParams.workOrderStepOrderStepOrderSubList.forEach(data => {
            data.operationCode = fromParams.operationCode;
            data.businessUnit = fromParams.businessUnit;
            let isStepClockedIn = clockedInStepList.find(item => {
                return this.areStepsEqual(data, item);
            });
            if (!isStepClockedIn) {
                allStepsAreClockdIn = false;
            }
        });
        return allStepsAreClockdIn;
    }

    setDataToClockGridAndOpenMultiClockModal(sfeClockData) {
        this.sfeClockGridData = sfeClockData ? sfeClockData : [];
        this.setDefaultTimeChargeTypeForSfeClock(this.sfeClockGridData);
        this.openMultiClockModal();
        let gridInstance = this.sfeClockGrid?.getGridInstance();
        gridInstance?.refresh();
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
        if (this.userData.businessUnitObj?.activateTimeCharging != "T") {
            let val = {
                "userId":    this.userId,
                "message":   null,
                "clockedOn": false
            };
            this.resolveDeferredObservable(val);
        } else if (!this.sfeDomain) {
            let t = this.lang[0].PROGRAM_ERROR;
            this.warningMessage = t.replace('%1%', 'Domain not provided for clock operation');
            this.failOnWarn = true;
            showModal(this.sfeClockWarning.nativeElement);
        } else {
            this.doExtendChecks = this.doExtendChecks;
            this.getState(multiFlag);
        }
        return this.$deferredObservable;
    }

    clockOff(groupManagementInfo) {
        this.onFlag = false;
        this.$deferredObservable = new Subject<DeferredReturnVal>();
        if (this.userData.businessUnitObj?.activateTimeCharging != "T") {
            let val = {
                "userId":     this.userId,
                "message":    null,
                "clockedOff": false
            };
            this.resolveDeferredObservable(val);
        } else {
            this.getState(false, false, groupManagementInfo);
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
            
                let editor = CheckBox.getInstance(e.cellElement.querySelector(".dx-select-checkbox"));  
                editor.option("disabled", true);  
                e.cellElement.style.pointerEvents = 'none';  
             
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('sfeClock onSelectionChanged', e);
            if (e.selectedRowsData && e.selectedRowsData.length > 0 && e.selectedRowsData[0].loginid != this.loginid && this.userData.businessUnitObj?.allowMultiTime == 'T') {
                this.loginid = e.selectedRowsData[0].loginid;
                this.loginChanged();
            }
            this.selectedStepInSfeClockModalGrid = e.selectedRowsData;
        };
        return gridConfig;
    }

    getListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [

            {
                "alignment": 'center',
                "dataField": 'loginid',
                "dataType":  'string',
                "caption":   lang[0].LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'fullName',
                "dataType":  'string',
                "caption":   lang[0].NAME
            },
            {
                "alignment": 'center',
                "dataField": 'clockInOutTime',
                "dataType":  'datetime',
                "caption":   lang[0].CLOCK_IN_TIME
            },
            {
                "alignment":             'center',
                "dataField":             'timeChargeType',
                "dataType":              'string',
                "caption":               lang[0].CHARGE_TYPE,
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
                "caption":   lang[0].LABOR_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'rejectDocument',
                "dataType":  'string',
                "caption":   lang[0].REJECTION_DOC
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "dataType":  'string',
                "caption":   lang[0].WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "dataType":  'string',
                "caption":   lang[0].WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang[0].STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "dataType":  'number',
                "caption":   lang[0].SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "dataType":  'string',
                "caption":   lang[0].STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "dataType":  'string',
                "caption":   lang[0].OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workShift',
                "dataType":  'string',
                "caption":   lang[0].WORK_SHIFT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "dataType":  'string',
                "caption":   lang[0].REVISED_BY
            }

        ];

        return columns;
    }

    setFocusToBarcodeInput(id: string): void {
        let element =  document.getElementById('#' + id);
        if (element) {
            setTimeout(() => {
                document.getElementById('#' + id).focus();
            }, 50);
        }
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
        if (this.sfeDomain.selectedWorkOrderData && this.sfeDomain.currentOperationInfo && !this.preventNonHostStepLaborCharging()) {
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
        let rows = this.sfeClockGrid?.getGridInstance().getSelectedRowsData();
        if (rows && rows.length > 0) {
            let rowsToDeslect = [];
            for (let clockIndex in rows) {
                if (rows[clockIndex].loginid != this.loginid) {
                    rowsToDeslect.push(rows[clockIndex]);
                }
            }
            if (rowsToDeslect.length > 0) {
                let gridInstance = this.sfeClockGrid?.getGridInstance();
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
        let gridInstance = this.sfeClockGrid?.getGridInstance();
        if (gridInstance && rows) {
            gridInstance.deselectAll();
            for (let i = 0; i < rows.length; i++ ) {
                this.removeClockedOffDataFromPendingList(rows[0]);
                let index = this.sfeClockGridData.indexOf(rows[i]);
                if (index > -1) {
                    this.sfeClockGridData.splice(index, 1);
                }
            }
            this.sfeClockGridOldData = lodash.cloneDeep(this.sfeClockGridData);
            gridInstance.refresh();
        }
    }

    applyFilterToSfeClockData() {
        if(this.fromAppHeader) {
            if(this.currentWorkOrderChargesOnly) {
                this.sfeClockGridData = this.sfeClockGridOldData.filter(row =>  this.sfeDomain.selectedWorkOrderData.workOrder === row.workOrder || this.isNonLaborRecord(row));
            } else {
                this.sfeClockGridData = lodash.cloneDeep(this.sfeClockGridOldData);
            }
            let gridInstance = this.sfeClockGrid?.getGridInstance();
            gridInstance.refresh();
        }
    }

    isNonLaborRecord(row) {
        switch(row.timeChargeType) {
            case "B":
            case "U":
            case "M":
                return true;
            default:
                return false;
        }
    }

    toggleCurrentWorkOrder() {
        // this.sfeDomain.selectedWorkOrderData.workOrder;
        this.currentWorkOrderChargesOnly = !this.currentWorkOrderChargesOnly;
        this.applyFilterToSfeClockData();
    }

    updateGridColumns() {
        setTimeout(() => {
            let dataGrid = this.sfeClockGrid?.getGridInstance();
            if (dataGrid) {
                let state = dataGrid.state();
                dataGrid.option("columns", this.getListGridColumns(this.lang) as Column[]);
                dataGrid.state(state);
                dataGrid.refresh();
            }
        }, 0);
    }

    validateLessSerialOnSelectedWorkOrderBeforeClockingOn() {
        if (this.sfeDomain.selectedWoHasLessSerialThanOrderQty) {
            this.messageDialogBoxService.show(this.sfeDomain.getPreventionMessageForLessSerialOnAWorkOrder(), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    preventNonHostStepLaborCharging() {
        return (this.userData.businessUnitObj?.gBusinessUnitExt?.prvntNonHostStepLaborChrg == 'T'
        && this.sfeDomain.currentOperationInfo.woOperationStepRecord && this.sfeDomain.currentOperationInfo.woOperationStepRecord.fromHost != 'T');
    }

    getWOstepOrderStepOrderSubList() {
        let paramsList = [];
        if (this.fromGroupManagement) {
            let groupManagementGridData = this.sfeDomain.groupManagementWoGridData;
            for ( let index = 0; index < groupManagementGridData.length; index++ ) {
                let alreadyInserted = paramsList.some(param => this.checkStepsEqualWithoutBuOpCode(groupManagementGridData[index], param));
                if (!alreadyInserted) {
                    let obj = {
                        "workOrder":    groupManagementGridData[index].workOrder,
                        "stepOrder":    groupManagementGridData[index].stepOrder ? groupManagementGridData[index].stepOrder : 0,
                        "stepOrderSub": groupManagementGridData[index].stepOrderSub ? groupManagementGridData[index].stepOrderSub : null,
                    };
                    paramsList.push(obj);
                }
            }
        } else {
            let obj = {
                "workOrder":    this.sfeDomain?.selectedWorkOrderData?.workOrder ? this.sfeDomain.selectedWorkOrderData.workOrder : null,
                "stepOrder":    this.sfeDomain.currentOperationInfo?.woOperationStepRecord?.stepOrder ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder : 0,
                "stepOrderSub": this.sfeDomain.currentOperationInfo?.woOperationStepRecord?.stepOrderSub ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub : null,
            };
            paramsList.push(obj);
        }
        this.hasSelectedWorkOrder = (this.sfeDomain?.selectedWorkOrderData?.workOrder ? true : false);
        this.sfeMultiClockScreenViewOnly = (this.sfeDomain?.selectedWorkOrderData?.workOrder ? false : true);
        return paramsList;
    }

    couldNotClockOntoNonHostWarningMessage(data) {
        let warningMessage = this.lang[0].COULD_NOT_CLOCK_ONTO_NON_HOST_STEP + '\n'
        + this.lang[0].OPERATION + ': ' + data.operationCode + '\n'
        + this.lang[0].STEP + ': ' + data.stepOrder + '\n'
        + this.lang[0].SUBSTEP + ': ' + data.stepOrderSub + '\n' + this.lang[0].SKIP_CLOCK_ON;
        return warningMessage;
    }

    couldNotClockOntoAlreadyClockedInStep(data) {
        let warningMessage = this.lang[0].COULD_NOT_CLOCK_ONTO_ALREADY_CLOCKED_IN_STEP + '\n'
        + this.lang[0].OPERATION + ': ' + data.operationCode + '\n'
        + this.lang[0].STEP + ': ' + data.stepOrder + '\n'
        + this.lang[0].SUBSTEP + ': ' + data.stepOrderSub + '\n' + this.lang[0].SKIP_CLOCK_ON;
        return warningMessage;
    }

    setWorkOrderAndOperationInfo(groupManagementInfo) {
        this.workOrderInfo = this.sfeDomain ? groupManagementInfo ? groupManagementInfo : this.sfeDomain.selectedWorkOrderData : null;
        this.operationInfo = this.sfeDomain ? groupManagementInfo ? groupManagementInfo : this.sfeDomain.currentOperationInfo : null;
        this.operationStepInfo = this.sfeDomain ? groupManagementInfo ? groupManagementInfo : this.sfeDomain.currentOperationInfo.woOperationStepRecord : null;
        this.fromGroupManagement = groupManagementInfo ? true : false;
    }

    runClockOn(userId: string, domain, userData, fromGroupManagement: boolean = false) {
        $log.info("performClockOn");
        let defaultResolveObj: any = {
            "userId":    this.userId,
            "message":   null,
            "clockedOn": false,
        };
        this.setSfeDomain(domain);
        if (!this.validateLessSerialOnSelectedWorkOrderBeforeClockingOn()) {
            defaultResolveObj.lessSerialValidationFailed = true;
            return Promise.resolve(defaultResolveObj);
        }
        
        if (this.preventNonHostStepLaborCharging()) {
            return Promise.resolve(defaultResolveObj);
        }

        if (fromGroupManagement) {
            //there is no requirement for clock on group managemnent
            this.fromGroupManagement = false;
            return Promise.resolve(defaultResolveObj);
        }
        this.setUserId(userId);
        this.userData = userData ? userData : this.userData;
        if (this.userData.businessUnitObj?.allowClockMultipleOp == 'T') {
            //Run multi
            return firstValueFrom(this.clockOn(true));
        } else {
            return firstValueFrom(this.clockOn());
        }
    }
    
    runClockOff(userId, domain, userData, fromGroupManagement: boolean = false, groupManagementInfo?) {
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
        this.userData = userData;
        return firstValueFrom(this.clockOff(groupManagementInfo));
    }
    
    runMultiClock(userData, domain, isForExternalDataSend: boolean = false, fromAppHeader: boolean = false, clockOnFromGroupManagement: boolean = false) {
        $log.info("runMultiClock");
        this.setSfeDomain(domain);
        this.userData = userData;
        this.isForExternalDataSend = isForExternalDataSend;
        // if (!isForExternalDataSend) {
        //     this.timeChargeType = 'L';
        // }
        if (fromAppHeader) { 
            this.fromAppHeader = true;
        } else {
            this.fromAppHeader = false;
        }
        this.fromGroupManagement = clockOnFromGroupManagement;
        this.sfeMultiClockScreenViewOnly = (this.sfeDomain?.selectedWorkOrderData?.workOrder ? false : true);
        return firstValueFrom(this.clockMulti(isForExternalDataSend));
    }

    changeLaborType(value: boolean) {
        this.isNcNumberDisabled = value;
    }
}

type DeferredReturnVal = {
    userId: string;
    message: string;
    clockedIn?: boolean;
    clockedOn?: boolean;
    clockedOff?: boolean;
}
