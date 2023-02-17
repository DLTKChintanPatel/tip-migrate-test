// LINT_TAG 8638AA17FBB5992EADCC11747CF2A799C5F33DE9ECEA63F3AB5DDA34E6DE11A7
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';

class businessUnitDeltekInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitDeltekInterfaceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitDeltekInterface', dataService, businessUnitSetupDomain, businessUnitDeltekInterfaceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitDeltekInterfaceService = businessUnitDeltekInterfaceService;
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

        this.dispOptions = [
            {
                "value": 'C',
                "label": this.vari[0].CREDIT_DUE
            },
            {
                "value": 'P',
                "label": this.vari[0].PAY_ANYWAY
            },
            { "value": 'R',
                "label": this.vari[0].REPAIR_REPLACE
            }
        ];
        this.serialAssignOptions = [
            {
                "value": 'Receipt',
                "label": this.vari[0].RECEIPT
            },
            {
                "value": 'Accept',
                "label": this.vari[0].ACCEPT
            }
        ];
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

export default businessUnitDeltekInterfaceController;
