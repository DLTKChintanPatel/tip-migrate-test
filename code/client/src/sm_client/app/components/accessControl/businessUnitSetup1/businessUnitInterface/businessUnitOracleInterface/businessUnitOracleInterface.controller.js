// LINT_TAG 4F7927542335DF399327D80F6D2658756FCBE4D13C69CA49885BB75B122465F4
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';

class businessUnitOracleInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitOracleInterfaceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitOracleInterface', dataService, businessUnitSetupDomain, businessUnitOracleInterfaceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitOracleInterfaceService = businessUnitOracleInterfaceService;
        this.loadData();
        this.mrpDispositionCode = [
            {
                "value": 'Reject',
                "label": this.vari[0].REJECT
            },
            {
                "value": 'Accept',
                "label": this.vari[0].ACCEPT
            }
        ];

        let self = this;
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.loadData();
        } );

        $scope.$on('RECORD_SAVED', function (event, arg) {
            self.enableWarehouseItemRelModified = false;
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
        this.enableWarehouseItemRelModified = false;
    }

    setScreenAcess() {
        if (this.domain.accessType != "E" || this.domain.showBuHistory) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
    }

    enableWarehouseItemRelChanged() {
        if (this.domain.currentBuRecord.enableWarehouseItemRel === 'T') {
            this.messageDialogBoxService.show(this.vari[0].ACTIVATE_WAREHOUSE_ITEM_RELATION, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.enableWarehouseItemRelModified = true;
                    this.dataModified();
                } else {
                    this.domain.currentBuRecord.enableWarehouseItemRel = 'F';
                }
            });
        } else {
            this.dataModified();
        }
    }
}

export default businessUnitOracleInterfaceController;
