// LINT_TAG DFF70D985FF925E05E28CD8F4643F438CD2790F91CE81177AA7B2C2EE29687C5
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