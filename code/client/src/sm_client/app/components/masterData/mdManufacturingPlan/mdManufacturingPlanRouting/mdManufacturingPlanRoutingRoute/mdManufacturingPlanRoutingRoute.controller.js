// LINT_TAG 8E8BD672CF2839A728BA42AC7900DF0315910E0AB0CD6A69D55DE6D013D345AE
'use strict';
import MdManufacturingPlanRoutingController from '../mdManufacturingPlanRouting.controller';
import $log from 'hlog';

class MdManufacturingPlanRoutingRouteController extends MdManufacturingPlanRoutingController {
    constructor ( dataService, mdManufacturingPlanDomain,  mdManufacturingPlanRoutingRouteService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super("MdManufacturingPlanRoutingRoute", dataService, mdManufacturingPlanDomain, mdManufacturingPlanRoutingRouteService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = mdManufacturingPlanDomain;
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
        if(this.domain.newRouteRecord) {
            this.domain.routeRecordEdited = true;
        }

        var self = this;

        $scope.$on( 'ROUTING_CREATE', function ( event, arg ) {
            self.gRouteCode = self.domain.routingData.gRouteCode;
            self.domain.routeRecordEdited = true;
        });

        $scope.$on('ROUTING_CHANGED', function (event, arg) {
            self.gRouteCode = self.domain.routingData.gRouteCode;
        });

        $scope.$on( 'ROUTING_SAVE', function ( event, arg ) {
            self.validateRecord();
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.routeRecordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
            }
        } );

    }

    startedEditing () {
        this.domain.routeRecordEdited = true;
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
            "isNew":          this.domain.newRouteRecord,
            "routeCode":      this.gRouteCode,
            "operationSteps": this.domain.routingData.operationSteps,
        };
        this.domain.oldRouteCode = angular.copy(this.domain.routingData.gRouteCode);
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
                    this.domain.routingData.gRouteCode = data.data.routeCode;
                    this.domain.routingData.operationSteps = data.data.operationSteps;
                    this.domain.clonedRoutingData = angular.copy(this.domain.routingData);
                    this.gRouteCode = data.data.routeCode;
                    if(!this.domain.newRouteRecord) {
                        this.domain.currentScreenName = this.name;
                        this.scope.$broadcast('MASS_UPDATE_WORK_ORDER');
                    }
                    this.domain.newRouteRecord = false;
                    this.domain.routeRecordEdited = false;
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
                    this.domain.newRouteRecord = false;
                    this.domain.routeRecordEdited = false;
                }
            } );
    }
}

export default MdManufacturingPlanRoutingRouteController;