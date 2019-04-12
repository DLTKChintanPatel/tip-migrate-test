// LINT_TAG 47E87F6DFA9B76AC3F8850EAF5DC5652D3BFEA7366E1FF8F6A88BA1FE16255E6
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';

class businessUnitAutomationInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitAutomationInterfaceService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitAutomationInterface', dataService, businessUnitSetupDomain, businessUnitAutomationInterfaceService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitAutomationInterfaceService = businessUnitAutomationInterfaceService;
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
    }
}

export default businessUnitAutomationInterfaceController;
