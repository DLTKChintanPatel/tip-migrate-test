// LINT_TAG DDAEAABD917FEDBC19D8559DED4A0D23040760460795A97FCD5E89B3D6EF1912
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
        this.domain.usingChildren = false;
    }

    queryData() {
        this.domain.originalGridData = [];
        this.domain.potentialAreasOfImpactGridData = [];
        $log.info( 'queryData' );
        let params = {
            "potAreaOfImpactName": this.domain.queryData.potentialAreasOfImpact,
            "businessUnit":        this.userData.businessUnit,
            "rStatus":             this.domain.active == true ? "A" : "I",
            "queryLbu":            this.domain.usingChildren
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
