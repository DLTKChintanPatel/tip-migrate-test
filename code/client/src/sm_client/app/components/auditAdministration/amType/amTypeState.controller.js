// LINT_TAG 5E211AAB2910764463E3E32F2B8BEC8092E1A306A08644EA68782DC199CA6C75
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
