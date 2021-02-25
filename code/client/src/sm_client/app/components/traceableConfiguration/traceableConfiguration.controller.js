// LINT_TAG 9CDFD986AA2A245A4AC3E77646D482D92743F9E35A31DB800F38A83F41BBEF29
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { showFirstPane } from '../splitter/splitter';

class TraceableConfigurationController extends ComponentController {
    constructor ( name, dataService, traceableconfigurationdomain, traceableconfigurationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, traceableconfigurationdomain );
        this.domain = traceableconfigurationdomain;
        this.Scope = $scope.vm;

        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.traceableConfigurationService = traceableconfigurationservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ($state.current.name.includes("app.shopfloorexecution.sfetraceableconfiguration.sfetclist")) {
            showFirstPane("ShopFloorSplitter");
        }

        this.domain.isShopFloorTc = ( $state.current.name.includes( 'shopfloorexecution' ) );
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
            let deferred = this.$q.defer();
            return deferred.resolve();
        }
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

    completeValadations (self, snUpperLevel, massComplete, singleComplete) {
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
                list.forEach( function ( element ) {
                    if (!element.alterOperation) {
                        if ( element.llSupplyType == 'Bulk' ) {
                            return;
                        }
                        if ( element.traceBySerialNumber == "T" && element.llSerialNumber == null ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_SERIAL_NUMBER;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByLotCode == "T" && element.lotCode == null ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_LOT_CODE;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByDateCode == "T" && element.dateCode == null ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_DATE_CODE;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByReceiverNumber == "T" && element.receiverNumber == null ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_RECEIVER_NUMBER;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByHeatCode == "T" && element.heatCode == null ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_HEAT_CODE;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByTraceCode == "T" && element.traceCode == null ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_TRACE_CODE;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByWorkOrder == "T" && element.workOrder == null ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_WORK_ORDER;
                            traceByList.push( traceby );
                        }
                        // if(self.snSetup.ignoreTraceByUid == "F" && element.traceByUid == "T" && element. == null){
                        //     let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_UID;
                        //     traceByList.push(traceby);
                        // }
                        if ( element.traceByShelfLife == "T" && element.lifeCycleDuration == null ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].TRACE_BY_SHELF_LIFE;
                            traceByList.push( traceby );
                        }
                        if ( element.traceByInventoryItemNumber == "T" && element.inventoryItemNumber == null ) {
                            let traceby = element.llPartNumber + ": " + self.vari[0].INVENTORY_ITEM_NUMBER;
                            traceByList.push( traceby );
                        }
                    }
                } );

                if ( traceByList.length > 0 ) {
                    if (!failSilent) {
                        self.warningMessage = self.vari[0].TC_REQUIRED_ASSOCIATED_FIELD;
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
                        if ( data.lowerLevelCompleted == true ) {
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
}

export default TraceableConfigurationController;
