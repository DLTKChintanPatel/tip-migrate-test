// LINT_TAG EF3583BE89AAFDAD8420FAB5D5093B1255561E519CB385AE264F4271FEDE1565
'use strict';
import RskTypeController from './rskType.controller'

class RskTypeStateController extends RskTypeController {
    constructor(dataService, rskTypeDomain, rskTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('rskType', rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default RskTypeStateController;
