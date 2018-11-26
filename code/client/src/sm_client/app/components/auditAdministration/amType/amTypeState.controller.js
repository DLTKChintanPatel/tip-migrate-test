// LINT_TAG 430986754C173FA26209A32D79BA411AD893F078D05B3E943BDD68E1B97048B8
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
