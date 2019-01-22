// LINT_TAG B7F378D0B9467BEB3982AA373BA4E4C8B98E1051A8E2A2682E218CC8DC211DD1
'use strict';
import ChLetterTypeController from './chLetterType.controller'

class ChLetterTypeStateController extends ChLetterTypeController {
    constructor(dataService, chLetterTypeDomain, chLetterTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('chLetterType', chLetterTypeService, dataService, $state, chLetterTypeDomain, $stateParams, $q, $scope,$timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default ChLetterTypeStateController;