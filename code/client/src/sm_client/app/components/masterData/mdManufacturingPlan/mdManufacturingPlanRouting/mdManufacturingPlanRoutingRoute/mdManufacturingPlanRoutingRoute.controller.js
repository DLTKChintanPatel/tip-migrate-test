// LINT_TAG A1AFD4B40A6130D744612DD9390B318719B7466FA2727B699367B1CB8B1C6DAB
'use strict';
import MdMnaufacturingPlanRoutingController from '../mdManufacturingPlanRouting.controller';
import $log from 'hlog';

class MdMnaufacturingPlanRoutingRouteController extends MdMnaufacturingPlanRoutingController {
    constructor ( dataService, mdManufacturingPlanRoutingDomain,  mdManufacturingPlanRoutingRouteService, $state, $stateParams, $q, $scope, $timeout ) {
        super( dataService, mdManufacturingPlanRoutingDomain, mdManufacturingPlanRoutingRouteService, $state, $stateParams, $q, $scope, $timeout );
        this.domain = mdManufacturingPlanRoutingDomain;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdManufacturingPlanRoutingRouteService = mdManufacturingPlanRoutingRouteService;
        this.vari = this.dataService.returnLanguage();
        if ( this.domain.routingData ) {
            this.gRouteCode = this.domain.routingData.gRouteCode;
        } else {
            this.gRouteCode = [];
        }

        this.historyRecord = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        var self = this;
        $scope.$on( 'ROUTING_CHANGED', function ( event, arg ) {
            self.gRouteCode = self.domain.routingData.gRouteCode;
            
        } );

        $scope.$on( 'ROUTING_CREATE', function ( event, arg ) {
            self.gRouteCode = self.domain.routingData.gRouteCode;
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

        this.appyMenuAccess()
    }

    appyMenuAccess(){
        // if ( this.userData.menuAccessMap.SFEtsWORouting834.accessType == "V" || !this.userData.menuAccessMap.SFEtsWORouting834.accessType ) {
        //     this.domain.screenIsViewOnly = true;
        //     // this.domain.deleteDisable = true;
        //     if ( !this.userData.menuAccessMap.SFEtsWORouting834 ) {
        //         this.warningMessage = this.vari[0].NOT_AUTHORIZED_ROUTING;
        //         this.$state.go( 'error', { "data": this.warningMessage } );
        //     } else if ( this.userData.menuAccessMap.SFEtsWORouting834.accessType == "V" ) {
        //         // this.domain.createNewDisable = true;
        //     }
        // }
    }

    startedEditing () {
        this.domain.recordEdited = true;
        this.domain.isNew = false;
    }

    validateRecord () {
        if ( this.gRouteCode.routeCode ) {
            if ( this.gRouteCode.routeNumber ) {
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
            "routeCode":      this.gRouteCode,
            "operationSteps": this.domain.routingData.operationSteps,
        };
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
                        this.historyRecord = data.data.gRouteCode;
                        this.focusId = "routeCode";
                        angular.element( '#duplicateRoutingRouteWarningModal' ).modal( 'show' );
                    } else {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
                    }
                } else {
                    if ( this.domain.newRecord == true ) {
                        this.domain.routingList.push( data.data.gRouteCode );
                        this.domain.selectedRouting = data.data.gRouteCode;
                        this.domain.selectedRoutingIndex = ( this.domain.routingList.length - 1 );
                    } else {
                        this.domain.routingList[this.domain.selectedRoutingIndex] = data.data.gRouteCode;
                        this.domain.selectedRouting = data.data.gRouteCode;
                    }
                    this.domain.routingData = data.data;
                    this.gRouteCode = data.data.gRouteCode;
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;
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
                    this.domain.routingList.push( data.data.gRouteCode );
                    this.domain.selectedRouting = data.data.gRouteCode;
                    this.domain.selectedRoutingIndex = ( this.domain.routingList.length - 1 );

                    this.domain.routingData = data.data;
                    this.gRouteCode = data.data.gRouteCode;
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;
                }
            } );
    }
}

export default MdMnaufacturingPlanRoutingRouteController;