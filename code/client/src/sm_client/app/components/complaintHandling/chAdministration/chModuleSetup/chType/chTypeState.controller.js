// LINT_TAG 8053C1D8DFFE4A8986DEC04B7847B80C104BA0A0F58FD1365952C1160E2F4BEE
'use strict';
import ChTypeController from './chType.controller'

class ChTypeStateController extends ChTypeController {
    constructor(dataService, chTypeDomain, chTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('chType', chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default ChTypeStateController;
