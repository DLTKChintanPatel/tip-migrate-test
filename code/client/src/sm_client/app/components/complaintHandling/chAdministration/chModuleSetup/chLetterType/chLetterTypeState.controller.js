// LINT_TAG A00EC83C920786B250DB3E77A102FEBAD373D64367BCCD7AA91417E43200E4B3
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