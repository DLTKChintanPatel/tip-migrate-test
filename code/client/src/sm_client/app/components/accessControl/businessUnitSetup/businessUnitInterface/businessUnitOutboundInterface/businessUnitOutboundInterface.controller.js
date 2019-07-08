// LINT_TAG 172E3BFC2B9F4E346A922A8921BBAE4FD7350A4EE16CE58626FE7BFA2814168D
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';

class businessUnitOutboundInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitOutboundInterfaceService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitOutboundInterface', dataService, businessUnitSetupDomain, businessUnitOutboundInterfaceService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitOutboundInterfaceService = businessUnitOutboundInterfaceService;
        this.loadData();
        
        let self = this;
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.loadData();
        } );
    }

    loadData(){
        this.screenIsViewOnly = false;
        if(this.domain.currentBuRecord){
            this.setScreenAcess();
        }
        else{
            this.screenIsViewOnly = true;
        }
    }

    setScreenAcess(){
        if(this.domain.accessType != "E" || this.domain.showBuHistory){
            this.screenIsViewOnly = true;
        }
        else{
            this.screenIsViewOnly = false;
        }
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
    }
}

export default businessUnitOutboundInterfaceController;
