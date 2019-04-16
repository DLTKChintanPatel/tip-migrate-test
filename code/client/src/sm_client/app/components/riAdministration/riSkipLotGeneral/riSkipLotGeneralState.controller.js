// LINT_TAG 6FED341AAC60600DA7F65458EFC89EBCAD464844E15991CEB0C868750E6CC5E4
'use strict';
import RiSkipLotGeneralController from './riSkipLotGeneral.controller'

class RiSkipLotGeneralStateController extends RiSkipLotGeneralController {
    constructor(dataService, $state, riSkipLotGeneralDomain, $stateParams, $q, $scope, $location, $timeout, riSkipLotGeneralService, messageDialogBoxService) {
        super('riSkipLotGeneral', riSkipLotGeneralService, dataService, $state, riSkipLotGeneralDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default RiSkipLotGeneralStateController;
