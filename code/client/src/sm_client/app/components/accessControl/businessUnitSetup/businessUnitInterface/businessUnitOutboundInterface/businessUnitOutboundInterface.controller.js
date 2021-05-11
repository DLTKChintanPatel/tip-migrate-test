// LINT_TAG 24BF4CDB250CCA21F2F850331E54658D142A0E65195FE2E8AEAE3E8BA01623D
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';

class businessUnitOutboundInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitOutboundInterfaceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitOutboundInterface', dataService, businessUnitSetupDomain, businessUnitOutboundInterfaceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitOutboundInterfaceService = businessUnitOutboundInterfaceService;
        this.sendCompleteInspectionEnabled = 'F';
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
        this.getSendCompleteInspectionEnabled();
    }

    getSendCompleteInspectionEnabled() {
        let params = {};
        this.sendCompleteInspectionEnabled = 'F';
        params.businessUnit = this.domain.currentBuRecord.businessUnit;
        this.dataService.getSendCompleteInspectionEnabled(params).then(data => {
            if (data.data) {
                if (data.data.message && data.data.messageType == "ERROR") {
                    this.showWarningMessage(data.data.message);
                } else {
                    this.sendCompleteInspectionEnabled = 'F';
                    if (data.data.sendCompleteInspectionEnabled) {
                        this.sendCompleteInspectionEnabled = data.data.sendCompleteInspectionEnabled;
                    }
                    this.domain.currentBuRecord = data.data.businessUnitObj;
                }
            }
        });
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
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

export default businessUnitOutboundInterfaceController;
