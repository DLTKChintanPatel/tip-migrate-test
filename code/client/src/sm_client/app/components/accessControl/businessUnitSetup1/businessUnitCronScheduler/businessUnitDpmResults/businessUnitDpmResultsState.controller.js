// LINT_TAG 230145308C8B08C9AE66D0B54D95D1BBEA6A4D64D938F6912855CCB0E80E8E63
'use strict';
import businessUnitDpmResultsController from './businessUnitDpmResults.controller';

class businessUnitDpmResultsStateController extends businessUnitDpmResultsController {
    constructor(dataService, businessUnitDpmResultsDomain, businessUnitSetupDomain, businessUnitDpmResultsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitDpmResultsController', dataService, businessUnitDpmResultsDomain, businessUnitSetupDomain, businessUnitDpmResultsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default businessUnitDpmResultsStateController;
