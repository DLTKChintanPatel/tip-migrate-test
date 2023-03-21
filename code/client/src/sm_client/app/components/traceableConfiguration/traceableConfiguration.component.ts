// LINT_TAG CC5132817FCE528963A943FB176992C8CF396AB85E20334BBD5972C1EDBFFBE9
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { showFirstPane } from '../splitter/splitter';
import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';
import { downloadFileFromServer } from '../common/downloadFile/downloadFile.controller';
import lodash from 'lodash';
import BaseComponentController from '../baseComponent.controller';
import { Component } from '@angular/core';
import { TraceableConfigurationDomain } from './traceableConfiguration.domain';
import { TraceableConfigurationService } from './traceableConfiguration.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { dateToFrmtDate, frmtDateToDate } from '../../utils/dateUtils';
import { isNullOrEmpty, isNullOrUndefined } from '../../utils/objectUtils';
import { TraceableConfigurationCommonController } from './traceableConfigurationCommon';

@Component({
	selector: 'traceable-configuration',
    templateUrl: './traceableConfiguration.html'
  })
export class TraceableConfigurationController extends TraceableConfigurationCommonController {

    partNumberMRUValues: any;
    clockStatePromise: any;
    
    processReport: any;
    disableLimitInput: boolean;
    disableDeviceHistoryReportOpt: boolean;
    disableConfigManagementReportOpt: boolean;
    
    warningMessage: string;
    constructor (  name: string, public domain: TraceableConfigurationDomain, public traceableConfigurationService: TraceableConfigurationService , tipSharedService: TipSharedService ) {
        super( "traceableconfiguration", domain, traceableConfigurationService, tipSharedService );

        this.domain.allAttachmentBarSettings = [];

        if ( !this.vari ) {
            this.initLanguage();
        }

        if (tipSharedService.stateInfoService.getCurrentState().includes("app.shopfloorexecution.sfetraceableconfiguration.sfetclist")) {
            showFirstPane("ShopFloorSplitter");
        }

        this.domain.isShopFloorTc = ( tipSharedService.stateInfoService.getCurrentState().includes( 'shopfloorexecution' ) );
        this.imSetup = null;

        this.domain.reportTypeList = [];
        this.findFormLoaded = {};
        this.getReportTypeList();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
    }

   

   
   

    triggerShelfLifeUpdateFromTcDetail(snUpperLevel) {
        this.loadGtLocationList();
        this.clearFieldsForShelfLifeUpdateModal();
        this.workOrderListForShelfLifeUpdateModal.push(snUpperLevel.workOrder);
        this.triggerShelfLifeUpdate(snUpperLevel);
    }

    

   

    shelfLifeUpdateModalClickUpdate() {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "workOrderList":  this.workOrderListForShelfLifeUpdateModal,
            "tcmInventoryPk": this.shelfLifeUpdateModalData.tcmInventoryPk
        };
        this.traceableConfigurationService.getLatestInventoryShelfLifeData(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.latestFound) {
                this.shelfLifeUpdateModalData.manufactureDate = frmtDateToDate(data.manufactureDate);
                this.shelfLifeUpdateModalData.shelfLifeExpirationDate = frmtDateToDate(data.shelfLifeExpirationDate);
                this.shelfLifeUpdateModalData.remainingRoomMinutes = data.remainingRoomMinutes;
                this.shelfLifeUpdateModalData.toolNum = data.toolNum;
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
                    "manufactureDate":         dateToFrmtDate(this.shelfLifeUpdateModalData.manufactureDate),
                    "shelfLifeExpirationDate": dateToFrmtDate(this.shelfLifeUpdateModalData.shelfLifeExpirationDate),
                    "remainingRoomMinutes":    this.shelfLifeUpdateModalData.remainingRoomMinutes,
                    "toolNum":                 this.shelfLifeUpdateModalData.toolNum,
                    "stockRoomLocation":       this.shelfLifeUpdateModalData.stockRoomLocation
                };
                this.traceableConfigurationService.updateInventoryFromTC(params).subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    //TODO
                    //.element('#shelfLifeUpdateModal').modal('hide');
                    if (this.name == 'tcDetail') {
                        this.domain.dispatchEvent('TRIGGER_DEVICE_APPROVAL');
                    }
                });
            });
    }

    

    validateStockRoomLocation() {
        if (this.shelfLifeUpdateModalData && !this.shelfLifeUpdateModalData.toolNum) {
            return new Promise((resolve) => {
                resolve(true);
            });
        }
        let params = {
            "toolNum":           this.shelfLifeUpdateModalData.toolNum,
            "businessUnit":      this.userData.businessUnit,
            'stockRoomLocation': this.shelfLifeUpdateModalData.stockRoomLocation
        };
        return this.dataService.validateStockRoomLocation(params)
            .then(data => {
                if (data.data.message === "PLEASE_ENTER_A_VALID_STOCK_ROOM_LOCATION" || data.data.message === "LOCATION_RELATION_INVALID") {
                    let warningMessage = this.vari[0][data.data.message];
                    warningMessage = warningMessage.replace("(%1%)", this.shelfLifeUpdateModalData.toolNum);
                    return  this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        //TODO
                        //angular.element('#stockRoomLocation').focus();
                        return false;
                    });
                } else if (data.data.message === "STOCK_ROOM_LOCATION_LOOKUP_WARN") {
                    let warningMessage = this.vari[0][data.data.message];
                    return this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then( response => {
                        if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return true;
                        } else {
                            //TODO
                            //angular.element('#stockRoomLocation').focus();
                            return false;
                        }
                    });
                }
                return true;
            });
    }

    validateInventoryUpdate() {
        let self = this;
        var deferred = $.Deferred();
        if (!self.shelfLifeUpdateModalData.toolNum) {
            if (self.imSetup.reqToolNum === 'T') {
                self.messageDialogBoxService.show(self.getVariMessage("TOOL_NUM_REQUIRED"), self.enums.MESSAGE_DIALOG_BOX.OK);
                deferred.reject();
            } else {
                deferred.resolve();
            }
        } else {
            self.dataService.toolNumLookUp({
                "toolNum":      self.shelfLifeUpdateModalData.toolNum,
                "businessUnit": this.userData.businessUnit
            }).then(data =>{
                if (data.data.valid === false) {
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
        if (isNullOrEmpty(this.shelfLifeUpdateModalData.tcmInventoryPk) && this.inventoryItems.size > 0) {
            let params = {
                "inventoryWorkOrderDataDTOList": this.inventoryAndWorkOrderDtoList,
                "businessUnit":                  this.userData.businessUnit
            };
            this.traceableConfigurationService.getTcmInventoryListByInventories(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    deferred.resolve([]);
                } else {
                    //TODO: CHECK DTO
                    //data.inventoryList.forEach(item => inventoryPkSet.add(item.tcmInventoryPk));
                    inventoryPkList = [ ...inventoryPkSet ];
                    deferred.resolve(inventoryPkList);
                }
            });
        } else {
            inventoryPkList.push(this.shelfLifeUpdateModalData.tcmInventoryPk);
            deferred.resolve(inventoryPkList);
        }
        return deferred.promise;
    }

    getReportTypeList() {
        this.dataService.getSnProcReportTypeList().then(data => {
            this.domain.test = data.data.reportTypeList;
            if (!data.message) {
                for (let i = 0; data.data.reportTypeList && i < data.data.reportTypeList.length; i++) {
                    this.domain.reportTypeList.push(data.data.reportTypeList[i].snRptType);
                }
            }
        });
    }

    allowPrintReport() {
        return this.domain.tcSelectedRow ? true : false;
    }

    openReportModal() {
        this.processReport = {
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
        };
        this.disableLimitInput = true;
        this.reportTypeChanged();
        if (this.domain.tcSelectedRow) {
            this.initializeUpperLvlValuesForReport();
        }
        //TODO
        //angular.element('#processReport').modal('show');
    }

    reportTypeChanged() {
        if (this.processReport.reportType != 'configManagement') {
            this.disableDeviceHistoryReportOpt = false;
            this.disableConfigManagementReportOpt = true;
        } else {
            this.disableDeviceHistoryReportOpt = true;
            this.disableConfigManagementReportOpt = false;
        }
    }

    initializeUpperLvlValuesForReport() {
        this.processReport.serialNumber = this.domain.tcSelectedRow.ulSerialNumber ? this.domain.tcSelectedRow.ulSerialNumber : "";
        this.processReport.partNumber = this.domain.tcSelectedRow.ulPartNumber ? this.domain.tcSelectedRow.ulPartNumber : "";
        this.processReport.lotCode = this.domain.tcSelectedRow.ulLotCode ? this.domain.tcSelectedRow.ulLotCode : "";
        this.processReport.heatCode = this.domain.tcSelectedRow.ulHeatCode ? this.domain.tcSelectedRow.ulHeatCode : "";
        this.processReport.dateCode = this.domain.tcSelectedRow.ulDateCode ? this.domain.tcSelectedRow.ulDateCode : "";
        this.processReport.traceCode = this.domain.tcSelectedRow.ulTraceCode ? this.domain.tcSelectedRow.ulTraceCode : "";
        this.processReport.workOrder = this.domain.tcSelectedRow.workOrder ? this.domain.tcSelectedRow.workOrder : "";
    }

    downloadReport() {
        let params = this.prepParamsForReport();
        this.traceableConfigurationService.getValidationResultForUpplorLevel(params).subscribe( data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
              this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (this.validateReportRequestData()) {
                    downloadFileFromServer('POST', 'tc/getConfigurationOrHistoryReport', this.prepParamsForReport());
                }
            }
        });
        return;
    }

    validateReportRequestData() {
        let isValid = true;
        if (!this.userData.businessUnit) {
            $log.info("Select Nonconformance before continue.");
            isValid = false;
        }
        return isValid;
    }

    prepParamsForReport() {
        if (this.processReport.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.processReport.partNumber);
        }
        let params = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        return params;
    }

    triggerLimitInput() {
        if (this.processReport.limitNoOfLvls) {
            this.disableLimitInput = !(this.processReport.limitNoOfLvls == true);
        } else {
            this.disableLimitInput = true;
        }
    }

    openPartNumberFindForm() {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(row) {
        //TODO
        //angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (row && row[0].partNumber) {
            this.processReport.partNumber = row[0].partNumber;
        }
    }

    loadGtLocationList() {
        if (!this.domain.gtLocationList || this.domain.gtLocationList.length == 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "status":       "A",
            };
            this.dataService.listStockRoomLocation(params)
                .then(data => {
                    data = data.data;
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList.unshift({});
                        this.gtLocationList = lodash.cloneDeep(data.gtLocationList);
                    }
                });
        }
    }


   
}


