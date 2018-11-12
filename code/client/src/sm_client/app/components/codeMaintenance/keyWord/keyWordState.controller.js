// LINT_TAG D421DC520DF6C6044634944E4F262AB61B03185DFD677635A39E358C28B3325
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