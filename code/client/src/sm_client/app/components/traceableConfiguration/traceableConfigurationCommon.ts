'use strict';
import * as lodash from 'lodash';
import { signal } from '@angular/core';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { dateToFrmtDate, frmtDateToDate } from '../../utils/dateUtils';
import { showModal } from '../../utils/htmlComponentUtils';
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from '../../utils/observableUtils';
import BaseComponentController from '../baseComponent.controller';
import { TraceableConfigurationDomain } from './traceableConfiguration.domain';
import { TraceableConfigurationService } from './traceableConfiguration.service';
import { isValueInList } from '../../utils/listUtils';
import { SnUpperLevelDTO } from 'src/sm_client/app/common/dataservice/dto/snUpperLevelDTO.model';
import { TcLowerLevel } from '../shopFloorExecution/shopFloorExecution.types';
import { TipPair } from '../../types/tipBasicTypes';
import { TcCheckUlValidationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcCheckUlValidationRequestDTO.model';

//This controller is used by the documentViewer directive.  It just passes the name to documentViewerController
//Place any required functionality for documentViewer state in documentViewerController, not here.
export class TraceableConfigurationCommonController extends BaseComponentController {

    // ==================== ANGULAR SIGNALS ====================
    // All signal declarations grouped by type for better organization

    // Boolean Signals (UI State - used in templates)
    disableConfigManagementReportOpt = signal<boolean>(false);
    disableDeviceHistoryReportOpt = signal<boolean>(false);
    disableLimitInput = signal<boolean>(false);
    massDataEntry = signal<boolean>(false);
    printRelAttachDisable = signal<boolean>(false);  // Used in tcDetail.html and tcList.html templates
    reportTypeDisable = signal<boolean>(false);  // Used in tcList.html and tcDetail.html templates

    // DevExtreme Refresh Signal (Required for OnPush + Signals)
    refreshDataSource = signal<number>(0);

    // Object Signals (Complex data structures used in templates)
    processReport = signal<any>({});
    shelfLifeUpdateModalData = signal<any>({});

    // ==================== END SIGNALS ====================

    // Regular Properties
    inventoryItems: any;
    uniqueWorkOrders: any;
    workOrderListForShelfLifeUpdateModal: any[];
    inventoryAndWorkOrderDtoList: any[];
    imSetup: any = {};
    gtLocationList: any;
    messageDialogBoxService: any;
    findFormLoaded: any;
    clockStatePromise: any;
    partNumberMRUValues: any;
    constructor ( name, public domain: TraceableConfigurationDomain,public  traceableConfigurationService: TraceableConfigurationService, public tipSharedService: TipSharedService, router: Router ) {
       
        super(name,tipSharedService.angularDataService,tipSharedService.navigationService,  domain, tipSharedService, router);
        this.activate();
        if( this.userData.moduleId == this.enums.MODULE_NAME.SFE ){
            //TODO
           //this.scope.$emit('SFE_SPLITTER_LOAD');
        }
        this.messageDialogBoxService =  this.tipSharedService.messageDialogBoxService;
    }
    activate () {
        super.activate();
    }

    isDisabledFromSFE() {
        return (this.domain.isShopFloorTc() && (lodash.get(this, 'domain.externalDomain.sfeViewOnly', true) || !lodash.get(this, 'domain.externalDomain.userHasSkill', false)));
    }

    getSnSetup () {
        if ( this.domain.isShopFloorTc() && this.domain.externalDomain && this.domain.externalDomain.snSetup ) {
            this.domain.snSetup = this.domain.externalDomain.snSetup;
        }
        if ( !this.domain.snSetup ) {
            let self = this;
            return firstValueFrom(this.traceableConfigurationService.getSnSetup()).then( data => {
                let message = data.message;
                if ( message ) {
                    self.warningMessage = self.lang()[message] ? self.lang()[message] : message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.snSetup = data.snSetup;
                    if ( this.domain.externalDomain ) {
                        this.domain.externalDomain.setSnSetup( data.snSetup );
                    }
                }
            } );
        } else {
            return Promise.resolve();
        }
    }

    getSnPwadmin () {
        if ( this.domain.isShopFloorTc() && this.domain.externalDomain && this.domain.externalDomain.snPwadmin ) {
            this.domain.snPwadmin = this.domain.externalDomain.snPwadmin;
        }
        if ( !this.domain.snPwadmin ) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.traceableConfigurationService.getSnPwAdmin( params )).then( data => {
                let message = data.message;
                if ( message ) {
                    let warningMessage = this.getVariMessage(message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.snPwadmin = data.snPwadmin;
                    if ( this.domain.externalDomain ) {
                        this.domain.externalDomain.snPwadmin = data.snPwadmin;
                    }
                }
            } );
        } else {
            return Promise.resolve();
        }
    }

    completeValidations(snUpperLevel: SnUpperLevelDTO, massComplete: boolean, singleComplete: boolean) {
        let deferred = $.Deferred();
        let failSilent = !singleComplete;
        let list: TcLowerLevel[] = [];
        if (singleComplete) {
            list = this.getValidationList();
        } else if (!massComplete) {
            list = this.getValidationListForUpperLevel(snUpperLevel);
        } else {
            list = this.getTcLowerLevelListForUpperLevel(snUpperLevel.ulsn);
        }

        list = list.filter(tl => this.canIgnoreLowerLevel(tl.llComponentType));

        this.ulValInvokeTrace( list, failSilent ).then( a => {
            if (a) {
                this.ulValQaCOnfirmation( list, failSilent ).then( b => {
                    if (b) {
                        this.ulValRevDiffernce( list, failSilent ).then( c => {
                            if (c) {
                                this.ulValSoftwareReq( list, massComplete ).then( d => {
                                    if (d) {
                                        this.ulValLlConfigsComp( snUpperLevel, massComplete ).then( e => {
                                            deferred.resolve(e);
                                        });
                                    } else {
                                        deferred.resolve(false);
                                    }
                                });
                            } else {
                                deferred.resolve(false);
                            }
                        });
                    } else {
                        deferred.resolve(false);
                    }
                });
            } else {
                deferred.resolve(false);
            }
        });
        return deferred.promise();
    }

    getValidationList (): TcLowerLevel[] {
        if (!this.massDataEntry()) {
            return this.domain.tcLowerLevelList();
        }
        let rows: TcLowerLevel[] = this.domain.tcLowerLevelGrid?.getGridInstance().getSelectedRowsData();
        let allRows: TcLowerLevel[] = [];
        let ulsnMap = new Map<number, boolean>();
        for (let row of rows) {
            if (!ulsnMap.has(row.llUlsn)) {
                ulsnMap.set(row.llUlsn, true);
                allRows = allRows.concat(this.domain.tcLowerLevelList().filter(item => item.llUlsn == row.llUlsn));
            }
        }
        return allRows;
    }

    getValidationListForUpperLevel (snUpperLevel: SnUpperLevelDTO): TcLowerLevel[] {
        let list: TcLowerLevel[] = [];
        for (let item of this.domain.tcLowerLevelList()) {
            if (item.llUlsn == snUpperLevel.ulsn) {
                list.push(item);
            }
        }
        return list;
    }

    getTcLowerLevelListForUpperLevel(ulsn: number): TcLowerLevel[] {
        let index = this.domain.tcDetailListForUpperLevel.findIndex(row => row.snUpperLevel.ulsn == ulsn);
        if (index > -1) {
            return this.domain.tcDetailListForUpperLevel[index].lowerConfigurationList ?? [];
        } else {
            return [];
        }
    }

    ulValInvokeTrace ( list: TcLowerLevel[], failSilent: boolean ): Promise<boolean> {
        //Invoke Traceability Control in Configuration Management
        return new Promise( resolve => {
            if ( this.domain.snSetup.invokeTraceControl == "M" || this.domain.snSetup.invokeTraceControl == "P" ) {
                let traceByList: string[] = [];
                let cellToFocus: TipPair<number, string>;
                list.forEach( ( element ) => {
                    if (element.alterOperation || element.llSupplyType == 'Bulk' ) {
                        return;
                    }
                    if ( element.traceBySerialNumber == "T" && isNullOrEmptyString(element.llSerialNumber) ) {
                        let traceby = element.llPartNumber + ": " + this.lang().TRACE_BY_SERIAL_NUMBER;
                        traceByList.push( traceby );
                        cellToFocus = cellToFocus ?? {left: element.id, right: "llSerialNumber"};
                    }
                    if ( element.traceByLotCode == "T" && isNullOrEmptyString(element.lotCode) ) {
                        let traceby = element.llPartNumber + ": " + this.lang().TRACE_BY_LOT_CODE;
                        traceByList.push( traceby );
                        cellToFocus = cellToFocus ?? {left: element.id, right: "lotCode"};
                    }
                    if ( element.traceByDateCode == "T" && isNullOrEmptyString(element.dateCode) ) {
                        let traceby = element.llPartNumber + ": " + this.lang().TRACE_BY_DATE_CODE;
                        traceByList.push( traceby );
                        cellToFocus = cellToFocus ?? {left: element.id, right: "dateCode"};
                    }
                    if ( element.traceByReceiverNumber == "T" && isNullOrEmptyString(element.receiverNumber) ) {
                        let traceby = element.llPartNumber + ": " + this.lang().TRACE_BY_RECEIVER_NUMBER;
                        traceByList.push( traceby );
                        cellToFocus = cellToFocus ?? {left: element.id, right: "receiverNumber"};
                    }
                    if ( element.traceByHeatCode == "T" && isNullOrEmptyString(element.heatCode) ) {
                        let traceby = element.llPartNumber + ": " + this.lang().TRACE_BY_HEAT_CODE;
                        traceByList.push( traceby );
                        cellToFocus = cellToFocus ?? {left: element.id, right: "heatCode"};
                    }
                    if ( element.traceByTraceCode == "T" && isNullOrEmptyString(element.traceCode) ) {
                        let traceby = element.llPartNumber + ": " + this.lang().TRACE_BY_TRACE_CODE;
                        traceByList.push( traceby );
                        cellToFocus = cellToFocus ?? {left: element.id, right: "traceCode"};
                    }
                    if ( element.traceByWorkOrder == "T" && isNullOrEmptyString(element.workOrder) ) {
                        let traceby = element.llPartNumber + ": " + this.lang().TRACE_BY_WORK_ORDER;
                        traceByList.push( traceby );
                        cellToFocus = cellToFocus ?? {left: element.id, right: "workOrder"};
                    }
                    if (this.domain.snSetup.ignoreTraceByUid == "F" && element.traceByUid == "T" && isNullOrEmptyString(element.storedUid)) {
                        let traceby = element.llPartNumber + ": " + this.lang().TRACE_BY_UID;
                        traceByList.push(traceby);
                        cellToFocus = cellToFocus ?? {left: element.id, right: "storedUid"};
                    }
                    if ( element.traceByShelfLife == "T" && isNullOrEmptyString(element.shelfLifeExpiration) ) {
                        let traceby = element.llPartNumber + ": " + this.lang().TRACE_BY_SHELF_LIFE;
                        traceByList.push( traceby );
                        cellToFocus = cellToFocus ?? {left: element.id, right: "shelfLifeExpiration"};
                    }
                    if ( element.traceByInventoryItemNumber == "T" && isNullOrEmptyString(element.inventoryItemNumber) ) {
                        let traceby = element.llPartNumber + ": " + this.lang().TRACE_BY_INVENTORY_ITEM_NUMBER;
                        traceByList.push( traceby );
                        cellToFocus = cellToFocus ?? {left: element.id, right: "inventoryItemNumber"};
                    }
                } );

                if ( traceByList.length > 0 ) {
                    if (!failSilent) {
                        this.warningMessage = this.domain.snSetup.invokeTraceControl == "M" ?  this.lang().TC_REQUIRED_ASSOCIATED_FIELD_YES_NO : this.lang().TC_REQUIRED_ASSOCIATED_FIELD;
                        this.warningMessage += '\n\n';
                        for (let item of traceByList) {
                            this.warningMessage += '    - ' + item + '\n';
                        }

                        if ( this.domain.snSetup.invokeTraceControl == "M" ) {
                            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    resolve(true);
                                } else {
                                    this.domain.tcLowerLevelGrid?.setFocusAndEditCell(cellToFocus.left, cellToFocus.right);
                                    resolve(false);
                                }
                            });
                        } else {
                            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.domain.tcLowerLevelGrid?.setFocusAndEditCell(cellToFocus.left, cellToFocus.right);
                                resolve(false);
                            });
                        }
                    } else {
                        resolve(false);
                    }
                } else {
                    resolve( true );
                }
            } else {
                resolve( true );
            }
        } );
    }

    ulValQaCOnfirmation(list: TcLowerLevel[], failSilent: boolean): Promise<boolean> {
        //Enable Lower Level QA Confirmation
        if (this.domain.snSetup.enableLowerQaConfirm != "T") {
            return Promise.resolve(true);
        }
        for (const element of list) {
            if (element.alterOperation || element.llSupplyType == 'Bulk') {
                continue;
            }
            if ( element.qaConfirmed == "F" ) {
                if (!failSilent) {
                    this.showMessageBox("QA_NOT_CONFIRMED", this.enums.MESSAGE_DIALOG_BOX.OK).then(()=> {
                        this.domain.tcLowerLevelGrid?.getGridInstance().selectRows([element.id], false);
                    });
                }
                return Promise.resolve(false);
            }
        }
        return Promise.resolve(true);
    }

    ulValRevDiffernce ( list: TcLowerLevel[], failSilent: boolean ): Promise<boolean> {
        //Allow Revision Difference
        return new Promise( resolve => {
            if ( this.domain.snSetup.activateRevDiffCheck == "T" ) {
                let elementList: string[] = [];
                let failedRowKey: number;
                list.forEach( element => {
                    if (element.alterOperation || element.llSupplyType == 'Bulk' ) {
                        return;
                    }
                    if ( element.allowRevDifference == "F" ) {
                        let llDesignRevision = isNullOrEmptyString(element.llDesignRevision) ? null : element.llDesignRevision;
                        let llPartRevision = isNullOrEmptyString(element.llPartRevision) ? null : element.llPartRevision;
                        if (llDesignRevision != llPartRevision) {
                            elementList.push( element.llPartNumber );
                            failedRowKey = failedRowKey ?? element.id;
                        }
                    }
                } );
                if ( elementList.length > 0 ) {
                    if (!failSilent) {
                        this.warningMessage = this.lang().DESIGN_AND_BUILD_REV_MISMATCH;
                        this.warningMessage = this.warningMessage.replace( "%1%", elementList.toString() );
                        this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(()=> {
                            this.domain.tcLowerLevelGrid?.getGridInstance().selectRows([failedRowKey], false);
                        });
                    }
                    resolve(false);
                } else {
                    resolve( true );
                }
            } else {
                resolve( true );
            }
        } );
    }

    ulValSoftwareReq ( list: TcLowerLevel[], failSilent: boolean ): Promise<boolean> {
        //softwareReqired
        return new Promise( resolve => {
            let softwareList: string[] = [];
            let failedRowKey: number;
            list.forEach( element => {
                if (element.alterOperation || element.llSupplyType == 'Bulk' ) {
                    return;
                }
                if ( element.softwareRequired == "T" && 
                    (isNullOrEmptyString(element.softwareCscName) || isNullOrEmptyString(element.softwareVersion))) {
                    softwareList.push( element.llPartNumber );
                    failedRowKey = failedRowKey ?? element.id;
                }
            } );
            if ( softwareList.length > 0 ) {
                if (!failSilent) {
                    this.warningMessage = this.lang().TC_SOFTWARE_NAME_AND_VERSION_REQUIRED;
                    this.warningMessage = this.warningMessage.replace("%1%", softwareList.toString());
                    this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.domain.tcLowerLevelGrid?.getGridInstance().selectRows([failedRowKey], false);
                    });
                }
                resolve( false );
            } else {
                resolve( true );
            }
        } );
    }
    //tcUlCompletionValidation

    ulValLlConfigsComp ( snUpperLevel: SnUpperLevelDTO, failSilent: boolean ) {
        //All lower level configurations are complete
        return new Promise( resolve => {
            if ( this.domain.snSetup.validateLowerLevelComplete == "M" || this.domain.snSetup.validateLowerLevelComplete == "P" ) {
                if (!this.massDataEntry() && !failSilent) {
                    let params: TcCheckUlValidationRequestDTO = {
                        "ulsn":         snUpperLevel.ulsn,
                        "businessUnit": this.userData.businessUnit,
                    };
                    this.traceableConfigurationService.tcUlCompletionValidation( params ).subscribe( data => {
                        if (data.message) {
                            this.warningMessage = data.message;
                           
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if ( data.lowerLevelCompleted) {
                            resolve( true );
                        } else if ( this.domain.snSetup.validateLowerLevelComplete == "M" ) {
                            this.warningMessage = this.lang().ONE_OR_MORE_LL_TC_IS_NOT_COMPLETED;
                            this.warningMessage = this.warningMessage.replace( "%1%", data.records.toString() );
                            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                                resolve(res == this.enums.MESSAGE_DIALOG_BOX.YES);
                            });
                        } else {
                            this.warningMessage = this.lang().TC_LL_TC_NOT_COMPLETED;
                            this.warningMessage = this.warningMessage.replace( "%1%", data.records.toString() );
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            resolve(false);
                        }
                    } );
                } else {
                    let params: TcCheckUlValidationRequestDTO = {
                        "ulsn":         snUpperLevel.ulsn,
                        "businessUnit": snUpperLevel.businessUnit,
                    };
                    this.traceableConfigurationService.tcUlCompletionValidation(params).subscribe(data => {
                        resolve(data.lowerLevelCompleted);
                    });
                }
            } else {
                resolve( true );
            }
        } );
    }

    triggerShelfLifeUpdateFromTcList(tcToCompleteList) {
        this.clearFieldsForShelfLifeUpdateModal();
        this.setFieldsForShelfLifeUpdateModal(tcToCompleteList);
        let snUpperLevel = lodash.cloneDeep(tcToCompleteList[0]);
        if (this.uniqueWorkOrders.size > 1) {
            snUpperLevel.workOrder = null;
        }
        if (this.inventoryItems.size > 1) {
            snUpperLevel.inventoryItemNumber = null;
        }
        if (this.inventoryItems.size > 0) {
            this.triggerShelfLifeUpdate(snUpperLevel);
        }
    }

    clearFieldsForShelfLifeUpdateModal() {
        this.inventoryItems = new Set();
        this.uniqueWorkOrders = new Set();
        this.workOrderListForShelfLifeUpdateModal = [];
        this.inventoryAndWorkOrderDtoList = [];
    }

    setFieldsForShelfLifeUpdateModal(tcToCompleteList) {
        tcToCompleteList.forEach(item => {
            this.inventoryAndWorkOrderDtoList.push({
                "workOrder":           item.workOrder,
                "inventoryItemNumber": item.inventoryItemNumber,
                "businessUnit":        item.businessUnit
            });
            if (!isNullOrEmpty(item.inventoryItemNumber)) {
                this.inventoryItems.add(item.inventoryItemNumber);
            }
            this.uniqueWorkOrders.add(item.workOrder);
            this.workOrderListForShelfLifeUpdateModal.push(item.workOrder);
        });
    }

    triggerShelfLifeUpdate(snUpperLevel) {
        this.getImSetup().then(() => {
            let params = {
                "businessUnit":        this.userData.businessUnit,
                "workOrder":           snUpperLevel.workOrder,
                "partNumber":          snUpperLevel.ulPartNumber,
                "inventoryItemNumber": snUpperLevel.inventoryItemNumber
            };
            this.traceableConfigurationService.getTcShelfLifeUpdateData(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.shelfLifeUpdateModalData.set({...data, manufactureDate: new Date()});
                    this.calculateShelfLifeExpirationDate();
                    this.findStorageLocationOnBlur();

                    ($(this.domain.shelfLifeUpdateModal.nativeElement) as any).modal('show');
                }
            });
        });
    }

    getImSetup() {
        var deferred = $.Deferred();
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        if (isNullOrUndefined(this.imSetup)) {
            this.traceableConfigurationService.getTcmImSetup(params)
                .subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.imSetup = data.imSetup;
                    }
                    deferred.resolve();
                });
        } else {
            deferred.resolve();
        }
        return deferred.promise();
    }

    calculateShelfLifeExpirationDate() {
        const expirationDate = lodash.cloneDeep(this.shelfLifeUpdateModalData().manufactureDate);
        expirationDate.setDate(this.shelfLifeUpdateModalData().manufactureDate.getDate()
                                                + this.shelfLifeUpdateModalData().shelfLife);
        this.shelfLifeUpdateModalData.update(data => ({...data, shelfLifeExpirationDate: expirationDate}));
    }

    findStorageLocationOnBlur() {
        this.shelfLifeUpdateModalData.update(data => ({...data, stockRoomLocation: null}));
        if (this.shelfLifeUpdateModalData() && this.shelfLifeUpdateModalData().toolNum) {
            let params = {
                "toolNum":      this.shelfLifeUpdateModalData().toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.traceableConfigurationService.findAssetNumberList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
                let valid = (data.gtMasterList && data.gtMasterList.length > 0);

                 this.filterStockRoomLocationDropDownList(valid ? data.gtMasterList[0] : null);
            });
        } else {
            this.gtLocationList = [];
        }
    }

    filterStockRoomLocationDropDownList(gtMaster) {
        if (gtMaster && gtMaster.useAssetStockLocRel === "T") {
            let params = {
                "businessUnit": gtMaster.businessUnit,
                "toolNum":      gtMaster.toolNum
            };
            this.traceableConfigurationService.getAssetToStockRoomLocationRelList(params)
                .subscribe(data => {
                    data = data;
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        let stockRoomLocationRelationList = data.assetToStockRoomLocationList.map(row =>
                            row.location + "#" + row.gtype + "#" + row.stockRoom);
                        this.gtLocationList = this.domain.gtLocationList.filter(row =>
                            stockRoomLocationRelationList.includes(row.location + "#" + row.gtype + "#" + row.stockRoom));
                        if (this.gtLocationList.length === 1) {
                            this.shelfLifeUpdateModalData.update(data => ({...data, stockRoomLocation: this.gtLocationList[0].location}));
                        } else {
                            this.shelfLifeUpdateModalData.update(data => ({...data, stockRoomLocation: null}));
                        }
                        this.gtLocationList.unshift({});
                    }
                });
        } else if (gtMaster) {
            this.gtLocationList = this.domain.gtLocationList.filter(row => row.gtype == gtMaster.gtype && row.stockRoom == gtMaster.stockRoom);
            this.gtLocationList.unshift({});
            this.shelfLifeUpdateModalData.update(data => ({...data, stockRoomLocation: null}));
        } else {
            this.gtLocationList = [];
            this.shelfLifeUpdateModalData.update(data => ({...data, stockRoomLocation: null}));
        }
    }

    showWarningMessage(messageKey) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(messageKey), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    getClockState() {
        let self = this;
        this.clockStatePromise = this.traceableConfigurationService.getSfeClockState().subscribe(data => {
            if (data.message) {
                self.warningMessage = self.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.sfeClockState = data.clock;
                self.domain.externalDomain.sfeClockState = data.clock;
            }
        });
    }

    shelfLifeUpdateModalClickUpdate() {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "workOrderList":  this.workOrderListForShelfLifeUpdateModal,
            "tcmInventoryPk": this.shelfLifeUpdateModalData().tcmInventoryPk
        };
        this.traceableConfigurationService.getLatestInventoryShelfLifeData(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.latestFound) {
                this.shelfLifeUpdateModalData.update(modalData => ({
                    ...modalData,
                    manufactureDate: frmtDateToDate(data.manufactureDate),
                    shelfLifeExpirationDate: frmtDateToDate(data.shelfLifeExpirationDate),
                    remainingRoomMinutes: data.remainingRoomMinutes,
                    toolNum: data.toolNum
                }));
            }
        });
    }

    shelfLifeUpdateModalClickOk() {
        this.validateInventoryUpdate()
            .then(() => this.getTcmInventoryPks())
            .then((inventoryPkList) => {
                let params = {
                    "businessUnit":            this.userData.businessUnit,
                    "tcmInventoryPkList":      inventoryPkList,
                    "manufactureDate":         dateToFrmtDate(this.shelfLifeUpdateModalData().manufactureDate),
                    "shelfLifeExpirationDate": dateToFrmtDate(this.shelfLifeUpdateModalData().shelfLifeExpirationDate),
                    "remainingRoomMinutes":    this.shelfLifeUpdateModalData().remainingRoomMinutes,
                    "toolNum":                 this.shelfLifeUpdateModalData().toolNum,
                    "stockRoomLocation":       this.shelfLifeUpdateModalData().stockRoomLocation
                };
                this.traceableConfigurationService.updateInventoryFromTC(params).subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    ($(this.domain.shelfLifeUpdateModal.nativeElement) as any).modal('hide');
                    if (this.name == 'tcDetail') {
                        this.domain.dispatchEvent('TRIGGER_DEVICE_APPROVAL');
                    }
                });
            });
    }

    validateInventoryUpdate() {
        let self = this;
        var deferred = $.Deferred();
        if (!self.shelfLifeUpdateModalData().toolNum) {
            if (self.imSetup.reqToolNum === 'T') {
                self.messageDialogBoxService.show(self.getVariMessage("TOOL_NUM_REQUIRED"), self.enums.MESSAGE_DIALOG_BOX.OK);
                deferred.reject();
            } else {
                deferred.resolve();
            }
        } else {
            firstValueFrom(self.traceableConfigurationService.toolNumLookUp({
                "toolNum":      self.shelfLifeUpdateModalData().toolNum,
                "businessUnit": this.userData.businessUnit
            })).then(data =>{
                if (data.valid === false) {
                    if (self.imSetup.toolNumValidate === 'V') {
                        self.messageDialogBoxService.show(self.getVariMessage("ENTER_A_VALID_STORAGE_LOCATION"), self.enums.MESSAGE_DIALOG_BOX.OK);
                        deferred.reject();
                    } else if (self.imSetup.toolNumValidate === 'O') {
                        deferred.resolve();
                    } else {
                        let warningMessage = self.getVariMessage("ENTER_A_VALID_STORAGE_LOCATION");
                        return self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    deferred.resolve();
                                } else {
                                    deferred.reject();
                                }
                            });
                    }
                } else {
                    return self.validateStockRoomLocation()
                        .then(response => {
                            if (response) {
                                deferred.resolve();
                            } else {
                                deferred.reject();
                            }
                        });
                }
            });
        }
        return deferred.promise();
    }

    getTcmInventoryPks() {
        let deferred = $.Deferred();
        let inventoryPkList = [];
        let inventoryPkSet = new Set();
        if (isNullOrEmpty(this.shelfLifeUpdateModalData().tcmInventoryPk) && this.inventoryItems.size > 0) {
            let params = {
                "inventoryWorkOrderDataDTOList": this.inventoryAndWorkOrderDtoList,
                "businessUnit":                  this.userData.businessUnit
            };
            this.traceableConfigurationService.getTcmInventoryListByInventories(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    deferred.resolve([]);
                } else {
                    data.inventoryList.forEach(item => inventoryPkSet.add(item.tcmInventoryPk));
                    inventoryPkList = [ ...inventoryPkSet ];
                    deferred.resolve(inventoryPkList);
                }
            });
        } else {
            inventoryPkList.push(this.shelfLifeUpdateModalData().tcmInventoryPk);
            deferred.resolve(inventoryPkList);
        }
        return deferred.promise;
    }

    validateStockRoomLocation() {
        if (this.shelfLifeUpdateModalData() && !this.shelfLifeUpdateModalData().toolNum) {
            return new Promise((resolve) => {
                resolve(true);
            });
        }
        let params = {
            "toolNum":           this.shelfLifeUpdateModalData().toolNum,
            "businessUnit":      this.userData.businessUnit,
            'stockRoomLocation': this.shelfLifeUpdateModalData().stockRoomLocation
        };
        return firstValueFrom(this.traceableConfigurationService.validateStockRoomLocation(params))
            .then(data => {
                if (data.message === "PLEASE_ENTER_A_VALID_STOCK_ROOM_LOCATION" || data.message === "LOCATION_RELATION_INVALID") {
                    let warningMessage = this.lang()[data.message];
                    warningMessage = warningMessage.replace("(%1%)", this.shelfLifeUpdateModalData().toolNum);
                    return  this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    
                        ($(this.domain.stockRoomLocation.nativeElement) as any).focus();
                        return false;
                    });
                } else if (data.message === "STOCK_ROOM_LOCATION_LOOKUP_WARN") {
                    let warningMessage = this.lang()[data.message];
                    return this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then( response => {
                        if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return true;
                        } else {
                            
                            ($(this.domain.stockRoomLocation.nativeElement) as any).focus();
                            return false;
                        }
                    });
                }
                return true;
            });
    }

    downloadReport() {
        let params = this.prepParamsForReport();
        this.traceableConfigurationService.getValidationResultForUpplorLevel(params).subscribe( data => {
            if (data.message) {
                this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
              this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (this.validateReportRequestData()) {
                    this.domain.tipDownloadFileComponent.downloadFileFromServer({method: 'POST', name: 'tc/getConfigurationOrHistoryReport', fields: this.prepParamsForReport()});
                   
                }
            }
        });
        return;
    }

    prepParamsForReport() {
        if (this.processReport().partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.processReport().partNumber);
        }
        let params = {
            ...this.processReport(),
            'businessUnit': this.userData.businessUnit
        };
        return params;
    }

    validateReportRequestData() {
        let isValid = true;
        if (!this.userData.businessUnit) {
            isValid = false;
        }
        return isValid;
    }

    openPartNumberFindForm() {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => {
            this.domain.partNumberFindForm.loadComponent().then(element=>{
                element.showFindForm(true);
            })
        }, 0);
    }

    partNumberFindFormGridClickOK(row) {

        if (row && row[0].partNumber) {
            this.processReport.update(report => ({...report, partNumber: row[0].partNumber}));
        }
    }

    triggerLimitInput() {
        if (this.processReport().limitNoOfLvls) {
            this.disableLimitInput.set(!(this.processReport().limitNoOfLvls == true));
        } else {
            this.disableLimitInput.set(true);
        }
    }

    reportTypeChanged() {
        if (this.processReport().reportType != 'configManagement') {
            this.disableDeviceHistoryReportOpt.set(false);
            this.disableConfigManagementReportOpt.set(true);
        } else {
            this.disableDeviceHistoryReportOpt.set(true);
            this.disableConfigManagementReportOpt.set(false);
        }
    }

    useSupplierEmailChanged(){

    }

    triggerShelfLifeUpdateFromTcDetail(snUpperLevel) {
        this.loadGtLocationList();
        this.clearFieldsForShelfLifeUpdateModal();
        this.workOrderListForShelfLifeUpdateModal.push(snUpperLevel.workOrder);
        this.triggerShelfLifeUpdate(snUpperLevel);
    }

    loadGtLocationList() {
        if (!this.domain.gtLocationList || this.domain.gtLocationList.length == 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "status":       "A",
            };
            this.traceableConfigurationService.listStockRoomLocation(params)
                .subscribe(data => {
                    data = data;
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.gtLocationList = [{}, ...data.gtLocationList];
                        this.gtLocationList = lodash.cloneDeep(data.gtLocationList);
                    }
                });
        }
    }

    allowPrintReport() {
        return this.domain.tcSelectedRow ? true : false;
    }

    getReportTypeList() {
        this.traceableConfigurationService.getSnProcReportTypeList().subscribe(data => {
            this.domain.test = data.reportTypeList;
            if (!data.message) {
                for (let i = 0; data.reportTypeList && i < data.reportTypeList.length; i++) {
                    this.domain.reportTypeList.update(list => [...list, data.reportTypeList[i].snRptType]);
                }
            }
        });
    }

    openReportModal() {
        this.processReport.set({
            'reportType':             'configManagement',
            'includeNcs':             false,
            'generateLabelFiles':     false,
            'includeComments':        false,
            'includeCustomSerialNum': false,
            'includePartDesc':        true,
            'includeImageHeader':     true,
            'reportOptionConfig':     'byChain',
            'reportOptionDevice':     'byHistory',
            'levelLimit':             10,
            'limitNoOfLvls':          false
        });
        this.disableLimitInput.set(true);
        this.reportTypeChanged();
        if (!objectIsEmpty(this.domain.tcSelectedRow)) {
            this.initializeUpperLvlValuesForReport();
        }

        //($(this.domain.processReport.nativeElement) as any).modal('show');
        showModal("#processReport");
    }

    initializeUpperLvlValuesForReport() {
        this.processReport.update(report => ({
            ...report,
            serialNumber: this.domain.tcSelectedRow.ulSerialNumber ? this.domain.tcSelectedRow.ulSerialNumber : "",
            partNumber: this.domain.tcSelectedRow.ulPartNumber ? this.domain.tcSelectedRow.ulPartNumber : "",
            lotCode: this.domain.tcSelectedRow.ulLotCode ? this.domain.tcSelectedRow.ulLotCode : "",
            heatCode: this.domain.tcSelectedRow.ulHeatCode ? this.domain.tcSelectedRow.ulHeatCode : "",
            dateCode: this.domain.tcSelectedRow.ulDateCode ? this.domain.tcSelectedRow.ulDateCode : "",
            traceCode: this.domain.tcSelectedRow.ulTraceCode ? this.domain.tcSelectedRow.ulTraceCode : "",
            workOrder: this.domain.tcSelectedRow.workOrder ? this.domain.tcSelectedRow.workOrder : ""
        }));
    }

    canIgnoreLowerLevel(componentType: string): boolean {
        let filteredComponentTypes = ['S', 'B'];
        return isValueInList(componentType, filteredComponentTypes) && this.doesBuHaveCostpointInterfaceProfile();
    }

    // downloadReport() {
    //     let params = this.prepParamsForReport();
    //     this.traceableConfigurationService.getValidationResultForUpplorLevel(params).subscribe( data => {
    //         if (data.message) {
    //             this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
    //           this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //         } else {
    //             if (this.validateReportRequestData()) {
    //                 this.domain.tipDownloadFileComponent.downloadFileFromServer({method:'POST',name:'tc/getConfigurationOrHistoryReport', fields: this.prepParamsForReport()});
    //             }
    //         }
    //     });
    //     return;
    // }

}

