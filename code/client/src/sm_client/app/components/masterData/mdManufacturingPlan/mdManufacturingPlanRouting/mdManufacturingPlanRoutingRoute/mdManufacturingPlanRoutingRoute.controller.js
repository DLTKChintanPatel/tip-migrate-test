// LINT_TAG 6DE811B19720133ED6682A2937091E9028B3C083E8B11902F362D4C379BF0720
'use strict';
import MdManufacturingPlanRoutingController from '../mdManufacturingPlanRouting.controller';
import $log from 'hlog';

class MdManufacturingPlanRoutingRouteController extends MdManufacturingPlanRoutingController {
    constructor ( dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, mdManufacturingPlanRoutingService,  mdManufacturingPlanRoutingRouteService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super("MdManufacturingPlanRoutingRoute", dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, mdManufacturingPlanRoutingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.Scope = $scope.vm;
        this.mdManufacturingPlanRoutingRouteService = mdManufacturingPlanRoutingRouteService;
        if ( this.domain.routingData ) {
            this.gRouteCode = this.domain.routingData.gRouteCode;
        } else {
            this.gRouteCode = [];
        }

        this.historyRecord = [];
        this.domain.routingList = [];
        if (this.domain.newRouteRecord) {
            this.domain.routeRecordEdited = true;
        }

        if (this.domain.displayDetail == null) {
            this.domain.displayDetail = false;
        }

        let self = this;

        $scope.$on( 'ROUTING_CREATE', function ( event, arg ) {
            self.gRouteCode = self.domain.routingData.gRouteCode;
            self.domain.routeRecordEdited = true;
        });

        $scope.$on('ROUTING_CHANGED', function (event, arg) {
            self.gRouteCode = self.domain.routingData.gRouteCode;
            self.domain.routeCodeDataLoaded = true;
        });

        $scope.$on( 'ROUTING_SAVE', function ( ) {
            self.validateRecord();
        } );

        $scope.$on( '$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            if (this.domain.routeRecordEdited) {
                event.preventDefault();
                this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                angular.element('#generalRoutingOpWarningModal').modal('show');
            } else if (!toState.name.includes("routing") && this.canAddToPlan() && !this.continueWithoutSaving) {
                let goingToStateWithoutSaving = toState.name;
                $log.info("goingtostate=", toState.name);
                event.preventDefault();
                this.messageDialogBoxService.show(this.vari[0].WARN_ON_NO_ADD_TO_PLAN, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.continueWithoutSaving = true;
                        this.$state.go(goingToStateWithoutSaving, {});
                    }
                });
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
                        this.historyRecord = data.data.routeCode;
                        this.focusId = "routeCode";
                        angular.element( '#duplicateRoutingRouteWarningModal' ).modal( 'show' );
                    } else {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
                    }
                } else {
                    if (data.data.routeCode) {
                        this.populateRouteFieldsOfCurrentSelectedPlan(data.data.routeCode, data.data.updatedPlan);
                    }
                    this.domain.routingData.gRouteCode = data.data.routeCode;
                    this.domain.routingData.operationSteps = data.data.operationSteps;
                    this.domain.clonedRoutingData = angular.copy(this.domain.routingData);
                    this.gRouteCode = data.data.routeCode;
                    if (!this.domain.newRouteRecord) {
                        this.domain.currentScreenName = this.name;
                        this.scope.$broadcast('MASS_UPDATE_WORK_ORDER');
                    }
                    this.domain.newRouteRecord = false;
                    this.domain.routeRecordEdited = false;
                    this.loadRoutingOperationsData(this.domain.routingData.gRouteCode);
                }
            } );
    }

    usehistory () {
        this.historyRecord.whoModified = this.userData.loginId;
        this.historyRecord.planNumber = this.gRouteCode.planNumber;
        this.historyRecord.planRevision = this.gRouteCode.planRevision;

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
                    //There are few cases where the application wants to access gRouteCode property from
                    // routinData object but in case of reactivation, routingData object does not have gRouteCode object as property
                    this.domain.routingData.gRouteCode = data.data.routeCode;
                    this.gRouteCode = data.data.routeCode;
                    if (this.gRouteCode) {
                        this.populateRouteFieldsOfCurrentSelectedPlan(this.gRouteCode);
                    }
                    this.domain.newRouteRecord = false;
                    this.domain.routeRecordEdited = false;
                }
            } );
    }

    toggleHeader() {
        this.domain.displayDetail = !this.domain.displayDetail;
    }
}

export default MdManufacturingPlanRoutingRouteController;