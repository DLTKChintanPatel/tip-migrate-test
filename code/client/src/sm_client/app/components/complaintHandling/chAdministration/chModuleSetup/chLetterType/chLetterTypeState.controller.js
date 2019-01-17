// LINT_TAG BD65F59B744C12A3AC31CDF49FD73A04C4D6B29990993A448ED49470A3009A1A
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