// LINT_TAG C4EA68033877829DCA7DE7D0BC936C56B2A7A25323A3C4207F55201C9AF3862E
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