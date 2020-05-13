// LINT_TAG 70775FFB3EED34D0E7D68E552A1B92A60EB88A9E79198FB93990CB321E641D08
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
            if (data.data.message) {
                if (data.data.messageType == "ERROR") {
                    this.showWarningMessage(data.data.message);
                } else {
                    this.sendCompleteInspectionEnabled = data.data.message;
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
