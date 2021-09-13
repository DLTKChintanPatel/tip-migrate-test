// LINT_TAG A60D587C0A196805D4ADDB3EAC24F186A33777ADB58E576A83AD9498DD48ED01
'use strict';
import $log from 'hlog';
import PotentialAreasOfImpactController from '../potentialAreasOfImpact.controller';

class PotentialAreasOfImpactQueryController extends PotentialAreasOfImpactController {
    constructor(potentialAreasOfImpactQueryService, dataService, $state, potentialAreasOfImpactDomain, $stateParams, $q, $scope, $timeout, potentialAreasOfImpactService, messageDialogBoxService) {
        super('potentialAreasOfImpactQuery', dataService, potentialAreasOfImpactDomain, potentialAreasOfImpactService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.potentialAreasOfImpactQueryService = potentialAreasOfImpactQueryService;
        this.initializeVariables();

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        let self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    initializeVariables() {
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = false;
        this.domain.saveDataDisable = true;
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
    }

    queryData() {
        this.domain.originalGridData = [];
        this.domain.potentialAreasOfImpactGridData = [];
        $log.info( 'queryData' );
        let params = {
            "potentialAreasOfImpact": this.domain.queryData.potentialAreasOfImpact,
            "businessUnit":           this.userData.businessUnit,
            "rStatus":                this.domain.active == true ? "A" : "I",
        };
        this.dataService.getPotentialAreasOfImpactList( params )
            .then( data => {
                $log.info( 'getPotentialAreasOfImpactList: ', data );
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.data.potentialAreasOfImpactList;
                    this.domain.potentialAreasOfImpactGridData = this.domain.originalGridData;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.$state.go("app.codemaintenance.potentialareasofimpact.potentialareasofimpactlist");
                }
            } );
    }
}

export default PotentialAreasOfImpactQueryController;
