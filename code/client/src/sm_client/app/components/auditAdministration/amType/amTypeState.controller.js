'use strict';
import AmTypeController from './amType.controller'

class AmTypeStateController extends AmTypeController {
    constructor(dataService, amTypeDomain, amTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('amType', amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default AmTypeStateController;
