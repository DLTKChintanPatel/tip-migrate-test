// LINT_TAG B291CEDC1F1C09B66C8B307BEE28EEA893C4A345ADDA75D3202D9C865CE9A251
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