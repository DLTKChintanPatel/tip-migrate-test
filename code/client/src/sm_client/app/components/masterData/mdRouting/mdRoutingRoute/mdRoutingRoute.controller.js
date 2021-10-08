// LINT_TAG 557E7E30A16AE325186BE080895E6DAFAE6280B4AE341E7FE4409AD62283F5A6
'use strict';
import mdRoutingController from '../mdRouting.controller';
import $log from 'hlog';
import { openMassUpdateWorkOrder } from '../mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder.controller';

class mdRoutingRouteController extends mdRoutingController {
    constructor ( dataService, mdroutingdomain, mdroutingRouteservice, $state, $stateParams, $q, $scope, $timeout, $compile ) {
        super( dataService, mdroutingdomain, mdroutingRouteservice, $state, $stateParams, $q, $scope, $timeout, $compile );
        this.domain = mdroutingdomain;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRoutingRouteService = mdroutingRouteservice;
        this.vari = this.dataService.returnLanguage();
        if ( this.domain.routingData ) {
            this.routeCode = this.domain.routingData.routeCode;
            if (this.routeCode) {
                this.routeCode.dateModifiedValue = this.dateToFrmtDateDetailedWithoutAmPm(this.routeCode.dateModified);
            }
        } else {
            this.routeCode = {};
        }

        this.historyRecord = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        var self = this;
        if (self.domain.routingData) {
            self.domain.isRouteReadOnly =  self.domain.routingData.routeCode &&
                                            self.domain.routingData.routeCode.planNumber &&
                                            self.domain.routingData.routeCode.planNumber > 0;
        } else {
            self.domain.isRouteReadOnly = true;
        }

        if (self.userData.menuAccessMap.MDfrmRouting953.accessType == "V" || (self.domain.routingData && self.domain.routingData.routeCode && self.domain.routingData.routeCode.businessUnit != self.userData.businessUnit)) {
            self.domain.screenIsViewOnly = true;
        } else {
            self.domain.screenIsViewOnly = false;
        }

        $scope.$on( 'ROUTING_CHANGED', function ( event, arg ) {
            self.domain.isRouteReadOnly = self.domain.routingData.routeCode &&
                                            self.domain.routingData.routeCode.planNumber &&
                                            self.domain.routingData.routeCode.planNumber > 0;
            if (self.userData.menuAccessMap.MDfrmRouting953.accessType == "V" || (self.domain.routingData && self.domain.routingData.routeCode && self.domain.routingData.routeCode.businessUnit != self.userData.businessUnit)) {
                self.domain.screenIsViewOnly = true;
            } else {
                self.domain.screenIsViewOnly = false;
            }
            self.routeCode = self.domain.routingData.routeCode;
            self.routeCode.dateModifiedValue = self.dateToFrmtDateDetailedWithoutAmPm(self.routeCode.dateModified);
        } );

        $scope.$on( 'ROUTING_CREATE', function ( event, arg ) {
            self.routeCode = self.domain.routingData.routeCode;
            self.routeCode.dateModifiedValue = self.dateToFrmtDateDetailedWithoutAmPm(self.routeCode.dateModified);
        } );

        $scope.$on( 'ROUTING_SAVE', function ( event, arg ) {
            self.validateRecord();
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );

        this.appyMenuAccess();
    }

    appyMenuAccess() {
        // if ( this.userData.menuAccessMap.MDfrmRouting953.accessType == "V" || !this.userData.menuAccessMap.MDfrmRouting953.accessType ) {
        //     this.domain.screenIsViewOnly = true;
        //     // this.domain.deleteDisable = true;
        //     if ( !this.userData.menuAccessMap.MDfrmRouting953 ) {
        //         this.warningMessage = this.vari[0].NOT_AUTHORIZED_ROUTING;
        //         this.$state.go( 'error', { "data": this.warningMessage } );
        //     } else if ( this.userData.menuAccessMap.MDfrmRouting953.accessType == "V" ) {
        //         // this.domain.createNewDisable = true;
        //     }
        // }
    }

    startedEditing () {
        this.domain.recordEdited = true;
        this.domain.isNew = false;
    }

    validateRecord () {
        if ( this.routeCode.routeCode ) {
            if ( this.routeCode.routeNumber ) {
                this.saveRecord();
            } else {
                this.warningMessage = this.vari[0].BLANK_ROUTE_NUMBER;
                this.focusId = "routeNumber";
                angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
            }
        } else {
            this.warningMessage = this.vari[0].BLANK_ROUTE_CODE;
            this.focusId = "routeCode";
            angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
        }
    }

    doFocus () {
        if ( this.focusId ) {
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    genRouteWarnOK() {
        angular.element( '#generalRoutingRouteWarningModal' ).modal( 'hide' );
        this.doFocus();
    }

    routeWarnNo() {
        angular.element( '#duplicateRoutingRouteWarningModal' ).modal( 'hide' );
        this.doFocus();
    }

    saveRecord () {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "isNew":          this.domain.newRecord,
            "routeCode":      this.routeCode,
            "operationSteps": this.domain.routingData.operationSteps,
        };
        this.oldRouteCode = angular.copy(this.domain.routingData.routeCode); // for mass update
        this.dataService.saveUpdateRouting( params )
            .then( data => {
                $log.info( 'routingList: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE_ROUTING" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_ROUTING;
                        this.focusId = "routeCode";
                        angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
                    } else if ( data.data.message == "ROUTING_HISTORY_EXISTS" ) {
                        this.warningMessage = this.vari[0].ROUTING_HISTORY_EXISTS;
                        this.historyRecord = data.data.routeCode;
                        this.focusId = "routeCode";
                        angular.element( '#duplicateRoutingRouteWarningModal' ).modal( 'show' );
                    } else {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
                    }
                } else {
                    //data.data.routeCode.dateModifiedValue = this.dateToFrmtDateDetailedWithoutAmPm(data.data.routeCode.dateModified);
                    if ( this.domain.newRecord == true ) {
                        this.domain.routingList.push( data.data.routeCode );
                        this.domain.selectedRouting = data.data.routeCode;
                        this.domain.selectedRoutingIndex = ( this.domain.routingList.length - 1 );
                    } else {
                        this.domain.routingList[this.domain.selectedRoutingIndex] = data.data.routeCode;
                        this.domain.selectedRouting = data.data.routeCode;
                    }
                    this.domain.routingData = data.data;
                    this.routeCode = data.data.routeCode;
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;
                    this.routeCode.dateModifiedValue = this.dateToFrmtDateDetailedWithoutAmPm(this.routeCode.dateModified);
                    this.openMassUpdate();
                }
            } );
    }

    usehistory () {
        this.historyRecord.whoModified = this.userData.loginId;

        let params = {
            "businessUnit": this.userData.businessUnit,
            "routeCode":    this.historyRecord,
        };
        this.dataService.reactivateRouting( params )
            .then( data => {
                $log.info( 'routingList: ', data );
                if ( data.data.message ) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
                } else {
                    this.domain.routingList.push( data.data.routeCode );
                    this.domain.selectedRouting = data.data.routeCode;
                    this.domain.selectedRoutingIndex = ( this.domain.routingList.length - 1 );

                    this.domain.routingData = data.data;
                    this.routeCode = data.data.routeCode;
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;
                }
            } );
    }

    openMassUpdate() {
        openMassUpdateWorkOrder(this, this.oldRouteCode, this.domain.routingData.routeCode.routeRev, true);
    }
}

export default mdRoutingRouteController;
