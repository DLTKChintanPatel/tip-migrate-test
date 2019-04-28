// LINT_TAG 6435376B362C8C9F3F663ED2F1DC357AD02B28F12DF256C7251C41FF0007FB99
'use strict';
import MdManufacturingPlanController from '../mdManufacturingPlan.controller';
import GridController from '../../../grid/grid.controller';
import $log from 'hlog';

class MdManufacturingPlanRoutingController extends MdManufacturingPlanController {
    constructor ( dataService, mdManufacturingPlanDomain, mdManufacturingPlanRoutingService, $state, $stateParams, $q, $scope, $timeout , messageDialogBoxService) {
        super( 'mdManufacturingPlanRouting', dataService, mdManufacturingPlanDomain, mdManufacturingPlanRoutingService ,$state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.domain = mdManufacturingPlanDomain;
        this.scope = $scope;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdManufacturingPlanRoutingService = mdManufacturingPlanRoutingService;
        this.vari = this.dataService.returnLanguage();

        this.continueModelGen = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info( "mdManufacturingPlanRouting tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        if ( this.userData.menuAccessMap.SFEtsWORouting834.accessType == "V" || !this.userData.menuAccessMap.SFEtsWORouting834.accessType ) {
            this.domain.screenIsViewOnly = true;
            if ( !this.userData.menuAccessMap.SFEtsWORouting834 ) {
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_ROUTING;
                this.$state.go( 'error', { "data": this.warningMessage } );
            } else if ( this.userData.menuAccessMap.SFEtsWORouting834.accessType == "V" ) {
            }
        }

        this.getManufacturingPlanRouteCodeData();
        var self = this;
        $scope.$on( 'MANUFACTURING_PLAN_RECORD_CHANGED', function ( event, arg ) {
            self.getManufacturingPlanRouteCodeData();
        } );
    }

    getManufacturingPlanRouteCodeData()
    {
        debugger
        let params = {
            planNumber: this.domain.currentSelectedRecord.planNumber,
            planRevision: this.domain.currentSelectedRecord.planRevision,
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getManufacturingPlanRouteCode(params).then(data=> {
            console.log(data);
            if(data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#generalRoutingModal').modal('show');
            }
            else {
                this.domain.routingData = data.data;
                this.scope.$broadcast('ROUTING_CHANGED'); 
            }
        })
    }
}

export default MdManufacturingPlanRoutingController;
