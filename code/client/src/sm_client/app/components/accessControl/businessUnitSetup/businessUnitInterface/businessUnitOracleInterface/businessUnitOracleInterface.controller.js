// LINT_TAG 21214A30079147B100E00EBD79F6168D06B3064DC3A5A59658E3AFBB056ADB5D
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';

class businessUnitOracleInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitOracleInterfaceService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitOracleInterface', dataService, businessUnitSetupDomain, businessUnitOracleInterfaceService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitOracleInterfaceService = businessUnitOracleInterfaceService;
        this.loadData();

        let self = this;
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.loadData();
        } );
    }

    loadData() {
        this.screenIsViewOnly = false;
        if (this.domain.currentBuRecord) {
            this.setScreenAcess();
        } else {
            this.screenIsViewOnly = true;
        }
    }

    setScreenAcess() {
        if (this.domain.accessType != "E" || this.domain.showBuHistory) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
    }
}

export default businessUnitOracleInterfaceController;
