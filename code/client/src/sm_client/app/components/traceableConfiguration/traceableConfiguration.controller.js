// LINT_TAG CC5132817FCE528963A943FB176992C8CF396AB85E20334BBD5972C1EDBFFBE9
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { showFirstPane } from '../splitter/splitter';
import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';
import { downloadFileFromServer } from '../common/downloadFile/downloadFile.controller';
import lodash from 'lodash';

class TraceableConfigurationController extends ComponentController {
    constructor ( name, dataService, traceableconfigurationdomain, traceableconfigurationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, traceableconfigurationdomain );
        this.domain = traceableconfigurationdomain;
        this.Scope = $scope.vm;
        this.scope = $scope;
        this.$timeout = $timeout;

        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.traceableConfigurationService = traceableconfigurationservice;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ($state.current.name.includes("app.shopfloorexecution.sfetraceableconfiguration.sfetclist")) {
            showFirstPane("ShopFloorSplitter");
        }

        this.domain.isShopFloorTc = ( $state.current.name.includes( 'shopfloorexecution' ) );
        this.imSetup = null;

        this.domain.reportTypeList = [];
        this.findFormLoaded = {};
        this.getReportTypeList();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
    }

    getSnSetup () {
        if ( this.domain.isShopFloorTc && this.domain.externalDomain && this.domain.externalDomain.snSetup ) {
            this.domain.snSetup = this.domain.externalDomain.snSetup;
        }
        if ( !this.domain.snSetup ) {
            let self = this;
            return this.dataService.getSnSetup().then( data => {
                $log.info( 'getSnSetup: ', data );
                let message = data.data.message;
                if ( message ) {
                    self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                    angular.element( '#warningMessageTc' ).modal( 'show' );
                } else {
                    self.domain.snSetup = data.data.snSetup;
                    if ( this.domain.externalDomain ) {
                        this.domain.externalDomain.setSnSetup( data.data.snSetup );
                    }
                }
            } );
        } else {
            return Promise.resolve();
        }
    }

    getClockState() {
        let self = this;
        this.clockStatePromise = this.dataService.getSfeClockState().then(data => {
            $log.info('getClockState: ', data);
            if (data.data.message) {
                self.warningMessage = self.getVariMessage(data.data.message);
                angular.element('#warningMessageTc').modal('show');
            } else {
                self.domain.sfeClockState = data.data.clock;
                self.domain.externalDomain.sfeClockState = data.data.clock;
            }
        });
    }

    getSnPwadmin () {
        if ( this.domain.isShopFloorTc && this.domain.externalDomain && this.domain.externalDomain.snPwadmin ) {
            this.domain.snPwadmin = this.domain.externalDomain.snPwadmin;
        }
        if ( !this.domain.snPwadmin ) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            return this.dataService.getSnPwAdmin( params ).then( data => {
                $log.info( 'getSnPwAdmin: ', data );
                let message = data.data.message;
                if ( message ) {
                    self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                    angular.element( '#warningMessageTc' ).modal( 'show' );
                } else {
                    this.domain.snPwadmin = data.data.snPwadmin;
                    if ( this.domain.externalDomain ) {
                        this.domain.externalDomain.snPwadmin = data.data.snPwadmin;
                    }
                }
            } );
        } else {
            let deferred = this.$q.defer();
            return deferred.resolve();
        }
    }

    completeValidations (self, snUpperLevel, massComplete, singleComplete) {
        let deferred = this.$q.defer();
        let failSilent = !singleComplete;
        let list = [];
        if (singleComplete) {
            list = self.getValidationList();
        } else if (!massComplete) {
            list = self.getValidationListForUpperLevel(snUpperLevel);
        } else {
            list = self.getTcLowerLevelListForUpperLevel(snUpperLevel.ulsn);
        }

        this.ulValInvokeTrace( self, list, failSilent ).then( a => {
            if (a) {
                this.ulValQaCOnfirmation( self, list, failSilent ).then( b => {
                    if (b) {
                        this.ulValRevDiffernce( self, list, failSilent ).then( c => {
                            if (c) {
                                this.ulValSoftwareReq( self, list, massComplete ).then( d => {
                                    if (d) {
                                        this.ulValLlConfigsComp( self, snUpperLevel, massComplete ).then( e => {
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
        return deferred.promise;
    }

    ulValInvokeTrace ( self, list, failSilent ) {
        //Invoke Traceability Control in Configuration Management
        return self.$q( ( resolve, reject ) => {
            if ( self.domain.snSetup.invokeTraceControl == "M" || self.domain.snSetup.invokeTraceControl == "P" ) {
                var traceByList = [];
                list.forEach( ( element ) => {
                    if (!element.alterOperation) {
                        if ( element.llSupplyType == 'Bulk' ) {
                            return;
                        }
                        if ( element.traceBySerialNumber == "T" && self.isNullOrEmptyString(element.llSerialNumber) ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_SERIAL_NUMBER;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByLotCode == "T" && self.isNullOrEmptyString(element.lotCode) ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_LOT_CODE;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByDateCode == "T" && self.isNullOrEmptyString(element.dateCode) ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_DATE_CODE;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByReceiverNumber == "T" && self.isNullOrEmptyString(element.receiverNumber) ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_RECEIVER_NUMBER;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByHeatCode == "T" && self.isNullOrEmptyString(element.heatCode) ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_HEAT_CODE;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByTraceCode == "T" && self.isNullOrEmptyString(element.traceCode) ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_TRACE_CODE;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByWorkOrder == "T" && self.isNullOrEmptyString(element.workOrder) ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_WORK_ORDER;
                            traceByList.push( traceby );
                        }
                        // if(self.snSetup.ignoreTraceByUid == "F" && element.traceByUid == "T" && element. == null){
                        //     let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_UID;
                        //     traceByList.push(traceby);
                        // }
                        if ( element.traceByShelfLife == "T" && self.isNullOrEmptyString(element.shelfLifeExpiration) ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_SHELF_LIFE;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByInventoryItemNumber == "T" && self.isNullOrEmptyString(element.inventoryItemNumber) ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].INVENTORY_ITEM_NUMBER;
                            traceByList.push( traceby );
                        }
                    }
                } );

                if ( traceByList.length > 0 ) {
                    if (!failSilent) {
                        self.warningMessage = self.domain.snSetup.invokeTraceControl == "M" ?  self.vari[0].TC_REQUIRED_ASSOCIATED_FIELD_YES_NO : self.vari[0].TC_REQUIRED_ASSOCIATED_FIELD;
                        self.warningMessage += '\n\n';
                        for (let item of traceByList) {
                            self.warningMessage += '    - ' + item + '\n';
                        }

                        if ( self.domain.snSetup.invokeTraceControl == "M" ) {
                            self.modalYesEvent = self.llInvokeTraceContinue;
                            self.modalNoEvent = self.llInvokeTraceCancel;
                            angular.element( '#continueMessageTcDetail' ).modal( 'show' );
                            //defer continue message click
                            self.UlCompleteDefer.llInvokeTraceDefer = $.Deferred();
                            self.UlCompleteDefer.llInvokeTraceDefer.done( e => {
                                resolve( true );
                            } );
                        } else {
                            angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                            self.$timeout(() => {}, 0);
                            // reject( self.warningMessage );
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

    ulValQaCOnfirmation ( self, list, failSilent ) {
        //Enable Lower Level QA Confirmation
        return self.$q( function ( resolve, reject ) {
            var lowerQaConfList = [];
            if ( self.domain.snSetup.enableLowerQaConfirm == "T" ) {
                list.forEach( function ( element ) {
                    if (element.alterOperation) {
                        return;
                    }
                    if ( element.llSupplyType == 'Bulk' ) {
                        return;
                    }
                    if ( element.qaConfirmed == "F" ) {
                        lowerQaConfList.push( element.llPartNumber );
                    }
                } );
                if ( lowerQaConfList.length > 0 ) {
                    if (!failSilent) {
                        self.warningMessage = self.vari[0].QA_NOT_CONFIRMED;
                        angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        // reject( self.warningMessage );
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

    ulValRevDiffernce ( self, list, failSilent ) {
        //Allow Revision Difference
        return self.$q( function ( resolve, reject ) {
            if ( self.domain.snSetup.activateRevDiffCheck == "T" ) {
                let elementList = [];
                list.forEach( function ( element ) {
                    if (element.alterOperation) {
                        return;
                    }
                    if ( element.llSupplyType == 'Bulk' ) {
                        return;
                    }
                    if ( element.allowRevDifference == "F" ) {
                        if ( element.llDesignRevision != element.llPartRevision ) {
                            elementList.push( element.llPartNumber );
                        }
                    }
                } );
                if ( elementList.length > 0 ) {
                    if (!failSilent) {
                        self.warningMessage = self.vari[0].DESIGN_AND_BUILD_REV_MISMATCH;
                        self.warningMessage = self.warningMessage.replace( "%1%", elementList );
                        angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        // reject( self.warningMessage );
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

    ulValSoftwareReq ( self, list, failSilent ) {
        //softwareReqired
        return self.$q( function ( resolve, reject ) {
            var softwareList = [];
            list.forEach( function ( element ) {
                if (element.alterOperation) {
                    return;
                }
                if ( element.llSupplyType == 'Bulk' ) {
                    return;
                }
                if ( element.softwareRequired == "T" && element.softwareCscName == null && element.softwareVersion == null ) {
                    softwareList.push( element.llPartNumber );
                }
            } );
            if ( softwareList.length > 0 ) {
                if (!failSilent) {
                    self.warningMessage = self.vari[0].TC_SOFTWARE_NAME_AND_VERSION_REQUIRED;
                    self.modalYesEvent = self.llSoftwareReqContinue;
                    self.modalNoEvent = self.llSoftwareReqCancel;
                    angular.element( '#continueMessageTcDetail' ).modal( 'show' );
                    //defer continue message click
                    self.UlCompleteDefer.llSoftwareReqDefer = $.Deferred();
                    self.UlCompleteDefer.llSoftwareReqDefer.done( e => {
                        resolve( true );
                    } );
                } else {
                    resolve( false );
                }
            } else {
                resolve( true );
            }
        } );
    }

    ulValLlConfigsComp ( self, snUpperLevel, failSilent ) {
        //All lower level configurations are complete
        return self.$q( function ( resolve, reject ) {
            if ( self.domain.snSetup.validateLowerLevelComplete == "M" || self.domain.snSetup.validateLowerLevelComplete == "P" ) {
                if (!self.massDataEntry && !failSilent) {
                    let params = {
                        "ulsn":         snUpperLevel.ulsn,
                        "businessUnit": self.userData.businessUnit,
                    };
                    self.traceableConfigurationService.tcUlCompletionValidation( params ).then( data => {
                        if (data.message) {
                            self.warningMessage = data.message;
                            //self.warningMessage = self.vari[0].self.warningMessage;
                            angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                        } else if ( data.lowerLevelCompleted == true ) {
                            resolve( true );
                        } else {
                            if ( self.domain.snSetup.validateLowerLevelComplete == "M" ) {
                                self.warningMessage = self.vari[0].ONE_OR_MORE_LL_TC_IS_NOT_COMPLETED;
                                self.warningMessage = self.warningMessage.replace( "%1%", data.records );
                                self.modalYesEvent = self.llCompleteContinue;
                                self.modalNoEvent = self.llCompleteCancel;
                                angular.element( '#continueMessageTcDetail' ).modal( 'show' );
                                //defer continue message click
                                self.UlCompleteDefer.llCompleteDefer = $.Deferred();
                                self.UlCompleteDefer.llCompleteDefer.done( e => {
                                    resolve( true );
                                } );
                            } else {
                                self.warningMessage = self.vari[0].TC_LL_TC_NOT_COMPLETED;
                                self.warningMessage = self.warningMessage.replace( "%1%", data.records );
                                angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                                // reject( self.warningMessage );
                            }
                        }
                    } );
                } else {
                    let params = {
                        "ulsn":         snUpperLevel.ulsn,
                        "businessUnit": snUpperLevel.businessUnit,
                    };
                    self.traceableConfigurationService.tcUlCompletionValidation(params).then(data => {
                        resolve(data.lowerLevelCompleted ? true : false);
                    });
                }
            } else {
                resolve( true );
            }
        } );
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
            if (!this.isNullOrEmpty(item.inventoryItemNumber)) {
                this.inventoryItems.add(item.inventoryItemNumber);
            }
            this.uniqueWorkOrders.add(item.workOrder);
            this.workOrderListForShelfLifeUpdateModal.push(item.workOrder);
        });
    }

    triggerShelfLifeUpdateFromTcList(tcToCompleteList) {
        this.clearFieldsForShelfLifeUpdateModal();
        this.setFieldsForShelfLifeUpdateModal(tcToCompleteList);
        let snUpperLevel = angular.copy(tcToCompleteList[0]);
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

    triggerShelfLifeUpdateFromTcDetail(snUpperLevel) {
        this.loadGtLocationList();
        this.clearFieldsForShelfLifeUpdateModal();
        this.workOrderListForShelfLifeUpdateModal.push(snUpperLevel.workOrder);
        this.triggerShelfLifeUpdate(snUpperLevel);
    }

    getImSetup() {
        var deferred = this.$q.defer();
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        if (this.isNullOrUndefined(this.imSetup)) {
            this.dataService.getTcmImSetup(params)
                .then(data => {
                    if (data.data.message) {
                        this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.imSetup = data.data.imSetup;
                    }
                    deferred.resolve();
                });
        } else {
            deferred.resolve();
        }
        return deferred.promise;
    }

    triggerShelfLifeUpdate(snUpperLevel) {
        this.getImSetup().then(() => {
            let params = {
                "businessUnit":        this.userData.businessUnit,
                "workOrder":           snUpperLevel.workOrder,
                "partNumber":          snUpperLevel.ulPartNumber,
                "inventoryItemNumber": snUpperLevel.inventoryItemNumber
            };
            this.traceableConfigurationService.getTcShelfLifeUpdateData(params).then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.shelfLifeUpdateModalData = data;
                    this.shelfLifeUpdateModalData.manufactureDate = new Date();
                    this.calculateShelfLifeExpirationDate();
                    this.findStorageLocationOnBlur();
                    angular.element('#shelfLifeUpdateModal').modal('show');
                }
            });
        });
    }

    shelfLifeUpdateModalClickUpdate() {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "workOrderList":  this.workOrderListForShelfLifeUpdateModal,
            "tcmInventoryPk": this.shelfLifeUpdateModalData.tcmInventoryPk
        };
        this.traceableConfigurationService.getLatestInventoryShelfLifeData(params).then(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.latestFound) {
                this.shelfLifeUpdateModalData.manufactureDate = this.frmtDateToDate(data.manufactureDate);
                this.shelfLifeUpdateModalData.shelfLifeExpirationDate = this.frmtDateToDate(data.shelfLifeExpirationDate);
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
                    "manufactureDate":         this.dateToFrmtDate(this.shelfLifeUpdateModalData.manufactureDate),
                    "shelfLifeExpirationDate": this.dateToFrmtDate(this.shelfLifeUpdateModalData.shelfLifeExpirationDate),
                    "remainingRoomMinutes":    this.shelfLifeUpdateModalData.remainingRoomMinutes,
                    "toolNum":                 this.shelfLifeUpdateModalData.toolNum,
                    "stockRoomLocation":       this.shelfLifeUpdateModalData.stockRoomLocation
                };
                this.traceableConfigurationService.updateInventoryFromTC(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.getVariMessage(message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    angular.element('#shelfLifeUpdateModal').modal('hide');
                    if (this.name == 'tcDetail') {
                        this.scope.$broadcast('TRIGGER_DEVICE_APPROVAL');
                    }
                });
            });
    }

    calculateShelfLifeExpirationDate() {
        this.shelfLifeUpdateModalData.shelfLifeExpirationDate = angular.copy(this.shelfLifeUpdateModalData.manufactureDate);
        this.shelfLifeUpdateModalData.shelfLifeExpirationDate.setDate(this.shelfLifeUpdateModalData.manufactureDate.getDate()
                                                + this.shelfLifeUpdateModalData.shelfLife);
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
                        angular.element('#stockRoomLocation').focus();
                        return false;
                    });
                } else if (data.data.message === "STOCK_ROOM_LOCATION_LOOKUP_WARN") {
                    let warningMessage = this.vari[0][data.data.message];
                    return this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then( response => {
                        if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return true;
                        } else {
                            angular.element('#stockRoomLocation').focus();
                            return false;
                        }
                    });
                }
                return true;
            });
    }

    validateInventoryUpdate() {
        let self = this;
        var deferred = self.$q.defer();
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
        return deferred.promise;
    }

    getTcmInventoryPks() {
        let deferred = this.$q.defer();
        let inventoryPkList = [];
        let inventoryPkSet = new Set();
        if (this.isNullOrEmpty(this.shelfLifeUpdateModalData.tcmInventoryPk) && this.inventoryItems.size > 0) {
            let params = {
                "inventoryWorkOrderDataDTOList": this.inventoryAndWorkOrderDtoList,
                "businessUnit":                  this.userData.businessUnit
            };
            this.traceableConfigurationService.getTcmInventoryListByInventories(params).then(data => {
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
        angular.element('#processReport').modal('show');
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
        this.traceableConfigurationService.getValidationResultForUpplorLevel(params).then( data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessageTcReport').modal('show');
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
        angular.element( '#partNumberQuery' ).modal( 'hide' );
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
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.domain.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList.unshift({});
                        this.gtLocationList = angular.copy(data.gtLocationList);
                    }
                });
        }
    }

    findStorageLocationOnBlur() {
        this.shelfLifeUpdateModalData.stockRoomLocation = null;
        if (this.shelfLifeUpdateModalData && this.shelfLifeUpdateModalData.toolNum) {
            let params = {
                "toolNum":      this.shelfLifeUpdateModalData.toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findAssetNumberList(params).then(data => {
                if (data.data.message) {
                    this.showWarningMessage(data.data.message);
                    return;
                }
                let valid = (data.data.gtMasterList && data.data.gtMasterList.length > 0);
                this.filterStockRoomLocationDropDownList(valid ? data.data.gtMasterList[0] : null);
            });
        } else {
            this.gtLocationList = [];
        }
    }

    isDisabledFromSFE() {
        return (this.domain.isShopFloorTc && (lodash.get(this, 'domain.externalDomain.sfeViewOnly', true) || !lodash.get(this, 'domain.externalDomain.userHasSkill', false)));
    }
}

export default TraceableConfigurationController;
