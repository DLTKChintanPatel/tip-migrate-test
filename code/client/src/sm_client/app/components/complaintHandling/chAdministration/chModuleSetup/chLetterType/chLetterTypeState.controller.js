// LINT_TAG 8ED042F2E23B4FB13051631AE2F5206B1BE8C880181EB29B30F3E47C980C262F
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