// LINT_TAG D5FBC09BA6221BE382661C35CF89F5F4C28FA3177BD5643C64A9FF17629423AD
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';

class businessUnitAutomationInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitAutomationInterfaceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitAutomationInterface', dataService, businessUnitSetupDomain, businessUnitAutomationInterfaceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            self.changeState(event);
        });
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

    changeChildCheckboxes() {
        if (this.domain.currentBuRecord.autoProcessRiCertClose == "F") {
            this.domain.currentBuRecord.autoProcessRiCertNotPnF = "F";
            this.domain.currentBuRecord.autoProcessSupplierApproved = "F";
        }
        if (this.domain.currentBuRecord.autoCreateLotConfiguration == "F") {
            this.domain.currentBuRecord.workOrderAsLotCode = "F";
        }
    }
}

export default businessUnitAutomationInterfaceController;
