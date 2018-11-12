// LINT_TAG 9DE28885CDE3CD6D674979DD27A4FE0FE80AFE8E605C9C2334EE2D04C467F
'use strict';
import $log from 'hlog';
import KeyWordController from './KeyWord.controller';

class KeyWordStateController extends KeyWordController{
      constructor(dataService, keyworddomain, keywordservice, $state, $stateParams, $q, $scope, $timeout){
        super('keyword', dataService, keyworddomain, keywordservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default KeyWordStateController;