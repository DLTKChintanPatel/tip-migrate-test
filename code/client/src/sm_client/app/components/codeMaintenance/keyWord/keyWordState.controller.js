// LINT_TAG 84709C933A12007A4BD65163A0C34860C7EC0CB9C0143E59090AB53315EA966B
'use strict';
import KeywordController from './Keyword.controller'

class KeywordStateController extends KeywordController {
    constructor(dataService, keywordDomain, keywordService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('keyword', keywordService, dataService, $state, keywordDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default KeywordStateController;