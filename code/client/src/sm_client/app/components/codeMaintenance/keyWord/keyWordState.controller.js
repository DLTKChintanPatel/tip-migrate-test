// LINT_TAG 3B0571CF4DDBD97C72AF342AEA2E9DBE9681376F6E57C01620515574F92AA7C1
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