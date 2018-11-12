// LINT_TAG 804D88061F11D9C88024D0A99C4C13CF02B6D96DB5895B81A4A4B0E00D5AD0C0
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